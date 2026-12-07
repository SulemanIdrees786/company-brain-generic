# Daily Prompts — Claude Code

Copy, replace the <placeholders>, paste. Full text of the prompt library (P1–P10 + S1): `PROMPT-LIBRARY.md`.

## 0. Short codes — just say the code in Claude Code
| Say | What it does | Skill that runs |
|---|---|---|
| `P1` | Traverse nested or tree-shaped data | recursive-data-traversal |
| `P2` | Find the root cause of a bug | dev-bug-investigation |
| `P3` | Analyse first, plan before coding | plan-before-coding |
| `P4` | Small scoped change, plan first | plan-before-coding |
| `P5` | New feature or module | plan-before-coding |
| `P6` | Fix a known bug | dev-bug-investigation |
| `P7` | Change existing working behaviour | plan-before-coding |
| `P8` | Optimise or simplify slow code | optimize-simplify |
| `P9` | Review changes before PR | pre-pr-review |
| `P10` | Choose the cheapest reliable agents and models | reliable-routing (watch in `/agent-monitor`) |
| `P11` | Legacy Requirements Recovery | legacy-requirements-recovery |
| `P12` | New Project Kickoff | new-project-kickoff |
| `P13` | DevOps Release Check | devops-release-check |
| `P14` | Forward Deployed Engineering Visit | forward-deployed-engineer |
| `P15` | First-Principles Challenge | first-principles-challenge |
| `P16` | Codebase Walkthrough for a New Developer | codebase-walkthrough |
| `P17` | SDLC Stage Check | sdlc-stage-check |
| `S1` | Full lifecycle for a large feature | senior-engineer |

## 1. Context and discovery
- `P10 — reliability 0.90: map this project (all areas), return a project profile` → project-discovery
- `minimal context: only what answers <question>` → minimal-context
- `split this change across agents by file, no two agents on the same file` → parallel-code-work

## 2. Bugs → dev-bug-investigation
- `<paste network payload / console output>  why does this happen? short bug + cause, ask before the fix`
- `after the fix: what was the issue and why did it happen?`

## 3. Run and test in the browser → dev-browser-testing
- `run the frontend and backend, I will log in in the browser, then test <scenario>`
- `open <page>, check the network payload of <api> after save`

## 4. Git → dev-git-workflow
- `commit message for staged changes` (no co-author lines)
- `stash` / `unstash` / `undo commit` / `discard only the last change`
- `make branch <feature>-<your-suffix> from this, commit each work separately`
- `push and open a PR to <feature-branch> with a description`

## 5. Test data → bulk-test-data-csv
- `make a 1.5M row CSV for <table> with valid ids`

## 6. Agents and model choice → reliable-routing · mod: agent-monitor
- `P10 — reliability 0.90: <task>` → smallest agent setup and the right model per sub-task
- `cheapest reliable way to do <task>?` / `should we use agents for this?`
- `/agent-monitor` → live pane: each agent's model, status, time, tool calls and real tokens

## 7. Built-in helpers
- `/fewer-permission-prompts` — stop repeated approval prompts
- `/loop 10m <prompt>` — repeat a check
- `/memory` — see what the assistant remembers
