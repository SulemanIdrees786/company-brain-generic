---
name: parallel-code-work
description: Use when a code change is large enough to split across agents - several independent modules, with clear file ownership. A lead defines shared interfaces first, each worker owns a disjoint set of files, and the lead integrates and verifies. Not for small or tightly coupled edits.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Parallel code work

Split only when there are two or more independent areas, and each worker can finish without waiting for another worker's edits. Otherwise do the change in one session: fewer tokens and no merge risk.

## Steps
1. **Plan (lead, main model).** List the files for each work package. No file may appear in two packages. Shared types and interfaces go into one package that runs first.
2. **Confirm the plan with the user** before spawning anything. Approval covers the plan, not each edit.
3. **Phase 1: shared interfaces.** Run that package alone (standard, medium effort). The lead reviews the result before continuing.
4. **Phase 2: work packages in parallel.** One worker per package. Model by task: standard for normal coding, cheap for renames, config and boilerplate, strong only for root-cause or security-sensitive parts. Each worker gets its files, the interface paths, the acceptance checks, and this rule: edit only your files; if you need another file changed, report it instead of editing it.
5. **Phase 3: integrate.** The lead merges, resolves reported items, runs the project's own tests and build, then one reviewer (co-reviewer) reads the combined diff.
6. **Report.** Files changed per worker, real test and build output, open items. Do not commit or push without approval.

## Cost guard
If coordination costs more than the work itself, stop and do it in one session.
