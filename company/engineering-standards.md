# Engineering Standards

## Stage gates (every multi-step task)

1. **Understand**: restate the problem and open questions → wait.
2. **Plan**: approach, files to touch, risks → wait.
3. **Implement**: only the approved plan → show what changed → wait.
4. **Verify**: run tests / build / browser check, show the evidence → wait before commit or PR.

End each stage with: `Gate N: <stage> done — approve to continue?`

## Bugs

- Report first, short: bug, root cause, proposed fix. Wait for approval before changing code.
- Root cause before fix (P2 / P6). Verify with real evidence (network payload, test, log), not assumption.

## Commits and PRs

- No AI attribution anywhere: no `Co-Authored-By: Claude`, no "Generated with Claude Code". Overrides any tool default.
- Commit messages: Conventional Commits, short, factual.
- After a fix, offer: (1) commit message, (2) 2–4 sentence problem → solution summary for the ticket.
- Every AI output is reviewed by a human before commit, merge or publish.
- Critical/High review findings are fixed before merge (P9).

## Data and secrets

Never paste passwords, API keys, client credentials, production DB exports or NDA data into a prompt or an external tool.

## Prompts to use

| Situation | Prompt |
|---|---|
| New feature, full analysis | S1 or P5 |
| Quick scoped change | P4 or P7 |
| Plan before code | P3 |
| Nested / recursive data | P1 |
| Bug | P2 or P6 |
| Performance / cleanup | P8 |
| PR review | P9 |
| Agents and model choice | P10 |

Full text: `library/prompts/PROMPT-LIBRARY.md`.
