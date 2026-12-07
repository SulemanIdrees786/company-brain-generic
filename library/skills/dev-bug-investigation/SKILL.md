---
name: dev-bug-investigation
description: Use when the user reports a bug or unexpected behavior (often pasted network payloads, console output, record ids, or Roman Urdu like "save ni hoi", "kyun ni update horhi", "dekho kyun"), says "P2" / "P6" / "root cause analysis" / "bug fix", or asks why something got slow / which commit caused a regression since a date.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Bug Investigation — Root Cause Analysis (P2) + Bug Fix (P6)

**REQUIRED BACKGROUND:** superpowers:systematic-debugging (root cause before fix).

## Root cause method (P2)
Treat the pasted payloads/code as the source of truth; don't assume unknown context.
1. **Trace** the logic and data flow step by step, start to finish.
2. **Verify** types, values, schema nesting, conditional branches, execution order, null/undefined.
3. **Locate the deviation** — the exact file:line where actual diverges from expected.
4. **Propose** the least intrusive fix. 5. Change only the essential lines.

After a fix (P6): check related code paths for the same issue, verify existing behavior isn't broken, summarize root cause + fix.

## Working contract (user preference)
1. Investigate → report **short**: the bug, the root cause (file:line), proposed fix in 1–3 lines.
2. **Stop and ask** "fix karun?" before editing code. Only skip asking if the user already said "fix it / implement it".
3. Before inventing a fix, search for an existing pattern in the codebase and cite it.
4. Stay in scope: fix only the reported case (e.g. "only cardinality and portions"), don't refactor nearby code.

## Steps
1. Parse what was pasted: endpoint, payload ids (the IDs in the request), which app (client 4200 vs admin 4201).
2. Locate both sides: frontend service/component and the backend controller/service. Decide frontend vs backend fault; prefer a frontend fix when the frontend can correct it.
3. For data questions by id ("2284578 dekho, kitny soft delete howy"), query the DB / API read-only and give counts in a small table. Never write to data without permission.
4. Reproduce in the UI when needed — use dev-browser-testing.
5. After the fix: verify by re-running, then offer commit message + 2-line problem/solution summary (dev-git-workflow).

## Regression / "it got slow since <date>"
```bash
git -C <repo> log --since=<date> --format='%h %ad %an %s' --date=short -- <suspect paths>
```
For each candidate: what changed, is it on the hot path (runs per save/write?), measured or estimated cost. Separate "new code" from "old code that existed before the date". Conclude plainly: "no regression" or "commit X adds ~N s because Y".

## Red flags
- Editing code before the user said go
- Long essay instead of bug + cause + fix
- Fixing adjacent "issues" that weren't asked for
