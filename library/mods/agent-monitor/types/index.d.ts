export type AgentState =
  | 'queued'
  | 'working'
  | 'waiting'
  | 'idle'
  | 'completed'
  | 'failed'
  | 'killed'
  | 'refused'

export type Tokens = {
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
}

export type AgentRow = {
  /** Harness agent id; the Agent call's tool_use_id until the spawn resolves. */
  id: string
  description: string
  type: string
  /** Model alias the call asked for, if any. */
  requested?: string
  /** Model the harness resolved / reported. */
  model?: string
  parentId?: string
  status: AgentState
  /** Last tool the agent called. */
  task?: string
  startedAt: number
  endedAt?: number
  toolCalls: number
  mcpCalls: number
  /** Summed from turn.complete usage; undefined until the harness reports any. */
  tokens?: Tokens
  /** Same type + description as an earlier spawn this session. */
  isRetry: boolean
  /** A retry on a higher model tier than the previous attempt. */
  isEscalation: boolean
}

export type MainRow = {
  toolCalls: number
  mcpCalls: number
  turns: number
  tokens?: Tokens
}

export type Clock = { now: number }

declare module 'claude-code' {
  interface PluginState {
    'agent-monitor': { agents: AgentRow[]; main: MainRow; clock: Clock }
  }
}
