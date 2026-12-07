import type { Register } from 'claude-code'

// Warn-only. Counts reads and searches since the last edit. At BUDGET, shows one warning per streak.
// Reference: company/investigation-depth.md (going deeper than the evidence needs is a cost).
const BUDGET = 20
const SEARCH_TOOLS = ['Read', 'Grep', 'Glob'] as const

let streak = 0
let warned = false

export const register: Register = on => {
  for (const tool of SEARCH_TOOLS) {
    on('tool.call', { tool }, ($, e, next) => {
      try {
        streak += 1
        if (streak >= BUDGET && !warned) {
          warned = true
          $.ui.status(`search-budget-guard (warning, not blocked): ${streak} reads and searches with no edit. State the hypothesis and the investigation level reached (company/investigation-depth.md).`)
        }
      } catch {
        // warn-only
      }
      return next(e)
    })
  }

  for (const tool of ['Edit', 'Write'] as const) {
    on('tool.call', { tool }, async ($, e, next) => {
      const ran = await next(e)
      streak = 0
      warned = false
      return ran
    })
  }
}
