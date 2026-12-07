import { atom, read, update } from 'claude-code'
import type { Register, ModelUsage, AgentStatus } from 'claude-code'

import type { AgentRow, AgentState, MainRow, Tokens } from '../types'

const PANE = 'agent-monitor'
const TITLE = 'Agent Activity Monitor'
const MAX_ROWS = 100

const agents = atom({ plugin: 'agent-monitor', key: 'agents' } as const, [] as AgentRow[])
const main = atom({ plugin: 'agent-monitor', key: 'main' } as const, {
  toolCalls: 0,
  mcpCalls: 0,
  turns: 0,
} as MainRow)
const clock = atom({ plugin: 'agent-monitor', key: 'clock' } as const, { now: 0 })

const ACTIVE: AgentState[] = ['queued', 'working', 'waiting']
const isActive = (row: AgentRow) => ACTIVE.includes(row.status)

const FROM_HARNESS: Record<AgentStatus, AgentState> = {
  pending: 'queued',
  running: 'working',
  waiting: 'waiting',
  idle: 'idle',
  completed: 'completed',
  failed: 'failed',
  killed: 'killed',
}

/** Only the three tiers whose order is known; anything else is not compared. */
const tierOf = (model?: string) =>
  model === undefined
    ? undefined
    : /haiku/i.test(model)
      ? 1
      : /sonnet/i.test(model)
        ? 2
        : /opus/i.test(model)
          ? 3
          : undefined

const addUsage = (sum: Tokens | undefined, u: ModelUsage): Tokens => ({
  input: (sum?.input ?? 0) + u.input_tokens,
  output: (sum?.output ?? 0) + u.output_tokens,
  cacheRead: (sum?.cacheRead ?? 0) + u.cache_read_input_tokens,
  cacheWrite: (sum?.cacheWrite ?? 0) + u.cache_creation_input_tokens,
})

const totalOf = (t?: Tokens) => (t ? t.input + t.output + t.cacheRead + t.cacheWrite : 0)

const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const elapsed = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m${String(s % 60).padStart(2, '0')}s`
}

const ICON: Record<AgentState, string> = {
  queued: '○',
  working: '●',
  waiting: '⏳',
  idle: '◌',
  completed: '✓',
  failed: '✗',
  killed: '■',
  refused: '⊘',
}

const COLOR: Record<AgentState, string> = {
  queued: 'subtle',
  working: 'claude',
  waiting: 'warning',
  idle: 'subtle',
  completed: 'success',
  failed: 'error',
  killed: 'error',
  refused: 'error',
}

const sameTask = (a: AgentRow, b: { type: string; description: string }) =>
  a.type === b.type && a.description.trim().toLowerCase() === b.description.trim().toLowerCase()

/** Rows in spawn order, each child right under its parent. */
const asTree = (rows: AgentRow[]) => {
  const ids = new Set(rows.map(r => r.id))
  const out: { row: AgentRow; depth: number }[] = []
  const walk = (parent: string | undefined, depth: number) => {
    for (const row of rows) {
      const isRoot = row.parentId === undefined || !ids.has(row.parentId)
      if (parent === undefined ? isRoot : row.parentId === parent) {
        out.push({ row, depth })
        walk(row.id, depth + 1)
      }
    }
  }
  walk(undefined, 0)
  return out
}

export const register: Register = on => {
  let ticking = false

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'agent-monitor',
      description: 'Open the Agent Activity Monitor pane',
    })

    // Live elapsed time and harness status, polled only while something runs.
    $.clock.every(1000, async () => {
      if (ticking) return
      ticking = true
      try {
        const rows = await read($, agents)
        if (!rows.some(isActive)) return
        const now = await $.clock.now()
        const live = new Map((await $.agent.list()).map(a => [a.id, a]))
        await update($, agents, list =>
          list.map(row => {
            const info = live.get(row.id)
            if (!info || row.status === 'refused') return row
            const status = FROM_HARNESS[info.status]
            const hasEnded = !ACTIVE.includes(status) && status !== 'idle'
            return {
              ...row,
              status,
              endedAt: hasEnded ? (row.endedAt ?? now) : undefined,
            }
          }),
        )
        await update($, clock, () => ({ now }))
      } finally {
        ticking = false
      }
    })

    return next(e)
  })

  on('command.run', { command: 'agent-monitor' }, async $ => {
    await $.ui.open({ id: PANE, title: TITLE })
    return { text: 'Agent Activity Monitor opened.' }
  })

  on('agent.spawn', async ($, e, next) => {
    const now = await $.clock.now()
    const earlier = (await read($, agents)).filter(r =>
      sameTask(r, { type: e.subagentType, description: e.description }),
    )
    const previous = earlier[earlier.length - 1]
    const queued: AgentRow = {
      id: e.tool_use_id,
      description: e.description,
      type: e.subagentType,
      requested: e.model,
      parentId: e.parentAgentId,
      status: 'queued',
      startedAt: now,
      toolCalls: 0,
      mcpCalls: 0,
      isRetry: previous !== undefined,
      isEscalation: false,
    }
    await update($, agents, list => [...list, queued].slice(-MAX_ROWS))
    await update($, clock, () => ({ now }))
    // No surface (e.g. headless) may refuse the pane; tracking goes on regardless.
    $.ui.open({ id: PANE, title: TITLE }).catch(() => undefined)

    const started = await next(e)

    await update($, agents, list =>
      list.map((row): AgentRow => {
        if (row.id !== queued.id) return row
        if (started.deny !== undefined) return { ...row, status: 'refused', endedAt: now }
        const model = started.model
        const before = tierOf(previous?.model)
        const after = tierOf(model)
        return {
          ...row,
          id: started.agentId ?? row.id,
          model,
          status: 'working',
          isEscalation: before !== undefined && after !== undefined && after > before,
        }
      }),
    )

    return started
  }).catch(($, e, next) => next(e)) // observer only: never block a spawn

  on('tool.call', async ($, e, next) => {
    const isMcp = e.tool.startsWith('mcp__')
    if (e.agentId === undefined) {
      await update($, main, m => ({
        ...m,
        toolCalls: m.toolCalls + 1,
        mcpCalls: m.mcpCalls + (isMcp ? 1 : 0),
      }))
    } else {
      await update($, agents, list =>
        list.map(row =>
          row.id === e.agentId
            ? {
                ...row,
                task: e.tool,
                status: row.status === 'idle' || row.status === 'completed' ? 'working' : row.status,
                endedAt: undefined,
                toolCalls: row.toolCalls + 1,
                mcpCalls: row.mcpCalls + (isMcp ? 1 : 0),
              }
            : row,
        ),
      )
    }
    return next(e)
  }).catch(($, e, next) => next(e)) // observer only: never block a tool call

  on('turn.complete', async ($, e, next) => {
    const now = await $.clock.now()
    if (e.agentId === undefined) {
      await update($, main, m => ({
        ...m,
        turns: m.turns + 1,
        tokens: e.usage ? addUsage(m.tokens, e.usage) : m.tokens,
      }))
    } else {
      const status: AgentState =
        e.reason === 'answer' ? 'completed' : e.reason === 'aborted' ? 'killed' : 'failed'
      await update($, agents, list =>
        list.map(row =>
          row.id === e.agentId
            ? {
                ...row,
                status,
                endedAt: now,
                model: e.usage?.model ?? row.model,
                tokens: e.usage ? addUsage(row.tokens, e.usage) : row.tokens,
              }
            : row,
        ),
      )
    }
    await update($, clock, () => ({ now }))
    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const rows = await read($, agents)
    const m = await read($, main)
    const { now } = await read($, clock)

    const active = rows.filter(isActive).length
    const done = rows.filter(r => r.status === 'completed').length
    const failed = rows.filter(r => ['failed', 'killed', 'refused'].includes(r.status)).length
    const agentTokens = rows.reduce((s, r) => s + totalOf(r.tokens), 0)
    const unreported = rows.filter(r => !isActive(r) && r.tokens === undefined).length
    const tools = m.toolCalls + rows.reduce((s, r) => s + r.toolCalls, 0)
    const mcps = m.mcpCalls + rows.reduce((s, r) => s + r.mcpCalls, 0)
    const room = Math.max(1, Math.floor(((e.viewport?.rows ?? 30) - 14) / 3))
    const tree = asTree(rows).slice(-room)

    const stat = (label: string, value: string) => (
      <Text>
        <Text dimColor>{label.padEnd(20)}</Text>
        {value}
      </Text>
    )

    return (
      <Box flexDirection="column">
        {rows.length === 0 && <Text dimColor>No subagents spawned yet (main loop only).</Text>}
        {tree.map(({ row, depth }) => {
          const pad = depth === 0 ? '' : `${'  '.repeat(depth - 1)}└ `
          const model = row.model ?? row.requested ?? 'inherit'
          const tok = row.tokens ? `${num(totalOf(row.tokens))} tok` : isActive(row) ? '… tok' : 'n/a tok'
          const flags = [row.isRetry && 'retry', row.isEscalation && 'escalated'].filter(Boolean).join(', ')
          return (
            <Box flexDirection="column">
              <Text>
                {pad}
                <Text color={COLOR[row.status]}>{ICON[row.status]} </Text>
                <Text bold>{row.description}</Text>
                <Text dimColor> · {row.type}</Text>
                {flags && <Text color="warning"> [{flags}]</Text>}
              </Text>
              <Text dimColor>
                {pad.replace('└', ' ')}  {row.status} · {model} · {elapsed((row.endedAt ?? now) - row.startedAt)} ·{' '}
                {row.toolCalls} tools{row.mcpCalls ? ` (${row.mcpCalls} MCP)` : ''} · {tok}
                {row.task && isActive(row) ? ` · last: ${row.task}` : ''}
              </Text>
            </Box>
          )
        })}
        <Text dimColor>{'─'.repeat(40)}</Text>
        {stat('Agents', `${rows.length} spawned · ${active} active · ${done} done · ${failed} failed`)}
        {stat('Tool calls', `${num(tools)} (main ${num(m.toolCalls)})`)}
        {stat('MCP calls', num(mcps))}
        {stat('Retries / escalations', `${rows.filter(r => r.isRetry).length} / ${rows.filter(r => r.isEscalation).length} (derived)`)}
        {stat('Tokens · agents', `${num(agentTokens)}${unreported ? ` (${unreported} unreported)` : ''}`)}
        {stat('Tokens · main loop', m.tokens ? `${num(totalOf(m.tokens))} over ${m.turns} turns` : 'not reported yet')}
        <Text dimColor>Tokens are harness-reported (input+output+cache). Cost and "tokens saved" are not shown: no real baseline.</Text>
      </Box>
    )
  })
}
