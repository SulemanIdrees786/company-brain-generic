# Quality gates

A gate that fails stops the flow. Write `blocked: <gate> — <reason>` to state.md and tell the owner. Never move to the next stage when a gate has failed.

| Gate | Kind | Passes when | Depth |
|---|---|---|---|
| Discovery | auto | Mode, depth and repos are in profile.md; the system map is current (brownfield) | all |
| Requirements | owner | intent.md has scope in/out; no requirement has an open status; `trace-check --ac` PASSes; every question is answered or marked default-accepted | M (combined with Plan), L |
| Architecture | owner | architecture.md is written and covers every requirement (trace-check), including integrations, infrastructure and UI; ADRs are proposed; no meeting objection is left open | L |
| Planning = end of Inception | owner | uow.md + trace.md are written; `trace-check requirements uow` PASSes; the build order, dependencies, L3 flags and the High risks from risks.md are shown; scope matches intent.md | all |
| Implementation | evidence | The `git diff --stat` files are a subset of the UOW Plan, or the extras are explained | per UOW |
| Testing | evidence | The test command output is green and includes the new tests | per UOW |
| Review | evidence | No Critical or High finding is open | per UOW |
| Release | owner, L4 | See Release below | when releasing |

Owner gates are shown like this, and then you stop:
```
Gate <name> — <project>
Evidence: <one line per check, e.g. "trace-check: PASS, 24 IDs">
Scope:    <what this approval covers, e.g. UOW-001..004>
L3 items: <list or none>
→ approve / modify / reject
```
Evidence gates do not ask the owner. Their result goes into the UOW's Evidence field.

## Release (Operations)

co-devops prepares the following, using only read-only commands:
- build command and result
- environment and config differences (no secret values)
- migration order and the rollback for each migration
- smoke-test list
- rollback plan for the release
- monitoring: which logs and metrics to watch, and for how long

The owner approves at **L4**: an L3 approval, plus CI green, plus a rollback plan shown, plus every migration either reversible or covered by a backup. Deploy, tag, push and run migrations each need their own approval, every time.

## Feedback loop

- A production bug or incident → the `company` bug flow. Link it to the UOW and requirement it breaks in trace.md.
- A new intent from the owner or from users → a new requirement ID with status `missing` in requirements.md, then back to Inception at the right depth.
- Each lesson the owner confirms → one line in `BRAIN/memory/lessons.md`. An assumption the AI made never becomes policy on its own.
