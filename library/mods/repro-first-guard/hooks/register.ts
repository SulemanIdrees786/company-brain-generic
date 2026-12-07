import type { Register } from 'claude-code'

// Warn-only. Source edits made before any test or run command in this session get one warning.
// Reference: company/investigation-depth.md (reproduce at D0-D1 before changing code).
const TEST_CMD = /\b(test|tests|jest|vitest|mocha|pytest|rspec|phpunit|go test|dotnet test|cargo test|ng test|karma|playwright test|npm (run )?(test|build|lint)|pnpm (test|build)|yarn (test|build))\b/i
const TEST_PATH = /(\.(spec|test)\.[a-z]+$|(^|[\\/])(tests?|__tests__)[\\/])/i
const DOC_PATH = /\.(md|txt|json|ya?ml)$/i

let testRan = false
let warned = false

export const register: Register = on => {
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const ran = await next(e)
    try {
      if (ran.deny === undefined && TEST_CMD.test(String(e.command))) testRan = true
    } catch {
      // warn-only: never change the result
    }
    return ran
  })

  for (const tool of ['Edit', 'Write'] as const) {
    on('tool.call', { tool }, ($, e, next) => {
      try {
        const file = String((e as unknown as Record<string, unknown>).file_path ?? '')
        if (!testRan && !warned && !TEST_PATH.test(file) && !DOC_PATH.test(file)) {
          warned = true
          $.ui.status('repro-first-guard (warning, not blocked): source edited before any test or run in this session. Reproduce the failure first (company/investigation-depth.md, D0-D1).')
        }
      } catch {
        // warn-only
      }
      return next(e)
    })
  }
}
