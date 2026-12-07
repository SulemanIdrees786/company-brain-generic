import type { Register } from 'claude-code'

// Warn-only checks for the `auto` rules in engineering-governance/prohibited-practices.md.
// Never blocks: every call continues with next(e) unchanged.
const CHECKS: { id: string; re: RegExp; file?: RegExp; msg: string }[] = [
  { id: 'ANG-001', re: /::ng-deep/, file: /\.(css|scss|less)$/, msg: 'use of ::ng-deep' },
  { id: 'ANG-004', re: /:\s*any\b/, file: /\.tsx?$/, msg: 'explicit any' },
  { id: 'SEC-001', re: /(api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"\s]{8,}['"]/i, msg: 'possible hardcoded secret' },
  { id: 'GEN-001', re: /catch\s*(\([^)]*\))?\s*\{\s*\}/, msg: 'empty catch block' },
  { id: 'DB-001', re: /SELECT\s+\*/i, msg: 'SELECT * query' },
]

function written(e: Record<string, unknown>): { file: string; text: string } {
  const file = typeof e.file_path === 'string' ? e.file_path : ''
  const text =
    typeof e.new_string === 'string' ? e.new_string : typeof e.content === 'string' ? e.content : ''
  return { file, text }
}

export const register: Register = on => {
  for (const tool of ['Edit', 'Write'] as const) {
    on('tool.call', { tool }, ($, e, next) => {
      const { file, text } = written(e as unknown as Record<string, unknown>)
      const hits = CHECKS.filter(c => (!c.file || c.file.test(file)) && c.re.test(text)).map(c => `${c.id} ${c.msg}`)
      if (hits.length) $.ui.status(`esg-guard (warning, not blocked): ${hits.join('; ')}`)
      return next(e)
    }).catch(($, e, next) => next(e))
  }
}
