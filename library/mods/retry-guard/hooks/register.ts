import type { Register } from 'claude-code'

// Counts failures per shell command in this session. After LIMIT failures of the same command
// without a success, it shows a warning. It never blocks and never changes the result.
const LIMIT = 3
const failures = new Map<string, number>()

function track($: { ui: { status(text: string | undefined): void } }, command: string, failed: boolean): void {
  if (!failed) {
    failures.delete(command)
    return
  }
  const n = (failures.get(command) ?? 0) + 1
  failures.set(command, n)
  if (n === LIMIT) $.ui.status(`retry-guard: failed ${n} times. Stop and report the error before retrying: ${command.slice(0, 60)}`)
}

export const register: Register = on => {
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const command = e.command.trim()
    const ran = await next({ ...e, command })
    try {
      if (ran.deny === undefined) track($, command, ran.isError === true)
    } catch {
      // warn-only: a failure here must not change the result
    }
    return ran
  })
}
