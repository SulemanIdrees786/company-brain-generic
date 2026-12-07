import { expect, mock, test } from 'claude-code/testing'

const PANE_PROPS = { title: 'Agent Activity Monitor', isFocused: false, bodyColumns: 100, placement: 'dock' } as never

test('tracks a subagent from spawn to completion with harness-reported tokens', async ($, on) => {
  // Bottom of each chain stands in for the engine.
  const clock = mock.clock(on, { now: 1_000_000 })
  on('turn.complete', async (_, e) => ({ text: e.answer }))
  on('agent.spawn', async () => ({ model: 'claude-haiku-5-5', agentId: 'a1' }))
  on('tool.call', async () => ({ result: 'ok' }) as never)

  await $.agent.spawn({
    tool_use_id: 'tu1',
    prompt: 'find files',
    description: 'Search repo',
    subagentType: 'Explore',
    provider: { plugin: 'engine', tier: 'core' },
    model: 'haiku',
    parentModel: 'claude-opus-5-5',
    background: true,
    fork: false,
  } as never)

  await $.tool.call({ tool: 'mcp__gh__issue', tool_use_id: 't2', agentId: 'a1' } as never)
  await $.tool.call({ tool: 'Grep', tool_use_id: 't3', agentId: 'a1', pattern: 'x' } as never)

  await clock.advance(4_000)
  await $.turn.complete({
    answer: 'done',
    durationMs: 1200,
    isAborted: false,
    turnId: 'turn1',
    agentId: 'a1',
    reason: 'answer',
    usage: {
      model: 'claude-haiku-5-5',
      input_tokens: 1000,
      output_tokens: 200,
      cache_read_input_tokens: 300,
      cache_creation_input_tokens: 0,
    },
  } as never)

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({
      plugin: 'agent-monitor',
      surface,
      component: 'Pane',
      requestId: 'agent-monitor',
      props: PANE_PROPS,
    })
    expect(await ui.find({ type: 'Text', text: /Search repo/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /completed · claude-haiku-5-5 · 4s/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /2 tools \(1 MCP\) · 1,500 tok/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /1 spawned · 0 active · 1 done/ })).toBeDefined()
    await ui.unmount()
  }
})

test('a same-task respawn on a stronger model counts as retry and escalation', async ($, on) => {
  mock.clock(on, { now: 1_000_000 })
  let n = 0
  on('agent.spawn', async () => {
    n += 1
    return n === 1 ? { model: 'claude-haiku-5-5', agentId: 'b1' } : { model: 'claude-opus-5-5', agentId: 'b2' }
  })
  const spawn = (id: string) =>
    $.agent.spawn({
      tool_use_id: id,
      prompt: 'debug it',
      description: 'Debug failing test',
      subagentType: 'general-purpose',
      provider: { plugin: 'engine', tier: 'core' },
      parentModel: 'claude-opus-5-5',
      background: true,
      fork: false,
    } as never)
  await spawn('u1')
  await spawn('u2')

  const ui = await $.ui.mount({
    plugin: 'agent-monitor',
    surface: 'terminal',
    component: 'Pane',
    requestId: 'agent-monitor',
    props: PANE_PROPS,
  })
  expect(await ui.find({ type: 'Text', text: /retry, escalated/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /1 \/ 1 \(derived\)/ })).toBeDefined()
  await ui.unmount()
})
