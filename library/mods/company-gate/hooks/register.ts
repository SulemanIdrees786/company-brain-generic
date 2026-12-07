import type { Register } from 'claude-code'

// L3 list: company-brain/company/permission-policy.md
const L3_BASH: [RegExp, string][] = [
  [/\bgit\s+push\b/, 'git push'],
  [/\bgit\s+merge\b/, 'git merge'],
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard'],
  [/\bgit\s+clean\s+-\w*f/, 'git clean'],
  [/\bgit\s+branch\s+-D\b/, 'delete branch'],
  [/\brm\s+-\w*r/, 'recursive delete'],
  [/\b(drop|truncate)\s+(table|database|schema)\b/i, 'drop/truncate'],
  [/\bdelete\s+from\b/i, 'SQL delete'],
  [/\bmigrat(e|ion)\b/i, 'migration'],
  [/\bdeploy\b/i, 'deploy'],
  [/\b(npm|pnpm|yarn)\s+publish\b/, 'package publish'],
  [/\bdocker\s+push\b/, 'docker push'],
  [/\bkubectl\s+(apply|delete|rollout)\b/, 'kubernetes change'],
  [/\bterraform\s+(apply|destroy)\b/, 'terraform change'],
  [/\bhelm\s+(install|upgrade|uninstall)\b/, 'helm change'],
  [/\b(aws|az|gcloud)\b.*\b(create|delete|update|put)\b/, 'cloud resource change'],
  [/\bgh\s+(pr\s+(create|merge|comment|review)|issue\s+(create|comment)|release\s+create)\b/, 'GitHub write'],
]

// External writes through MCP connectors: anything that is not a read.
const EXTERNAL_MCP = /^mcp__.*(gmail|odoo|slack|drive|canva|figma)/i
const READ_ONLY = /(search|read|get|list|fetch|find|query|status|export)/i

function l3Reason(tool: string, input: Record<string, unknown>): string | undefined {
  if (tool === 'Bash' && typeof input.command === 'string') {
    const hit = L3_BASH.find(([re]) => re.test(input.command as string))
    return hit && `${hit[1]}: ${input.command.slice(0, 200)}`
  }
  if (EXTERNAL_MCP.test(tool) && !READ_ONLY.test(tool.split('__').pop() ?? '')) return `external write: ${tool}`
  return undefined
}

export const register: Register = on => {
  on('tool.call', async ($, e, next) => {
    const reason = l3Reason(e.tool, e as unknown as Record<string, unknown>)
    if (!reason) return next(e)
    let answer: string
    try {
      answer = await $.ui.ask(`L3 action (company-gate). Allow this once? ${reason}`, ['Allow once', 'Deny'])
    } catch {
      return { deny: `company-gate: L3 action needs the owner's approval and nobody could be asked (${reason}).` }
    }
    return answer === 'Allow once'
      ? next(e)
      : { deny: `company-gate: the owner denied this L3 action (${reason}). Do not retry it another way; ask the owner.` }
  }).catch(($, e, next) =>
    next.called ? next(e) : { deny: 'company-gate: the L3 guard failed, so the call is refused. Ask the owner.' },
  )
}
