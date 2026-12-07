# Brownfield: work with an existing system

Understand first, change second. Map only the area the work touches. Never map the whole repo just in case.

## Discovery (system archaeology), cheapest step first

1. **Scan with a script.** Run `node S/scan-repo.js <repo>`.
   - If `P/system-map.md` already has a `scanned at <hash>` line, run `node S/scan-repo.js <repo> --since <hash>` instead. When none of the changed files are in the area this work touches, reuse the map as it is. Otherwise refresh only the affected section.
   - Put the output under `## Scan` with `scanned at <hash>, <date>`.
2. **Read existing knowledge before any code.** In this order:
   - the repo's CLAUDE.md / README
   - `BRAIN/projects/<repo>/`
   - ADRs for that project
   - the `project_<repo>_dev-config` memory
   - for repos, the matching `*` skill conventions
   - if `graphify-out/` exists in the repo, query the graph instead of reading files.
3. **Research the affected area** with co-researcher (haiku). Its brief contains targeted questions only:
   - entry points
   - an existing feature similar to this one (the pattern to copy)
   - the APIs and DB tables/entities involved
   - auth/RBAC checks on that path
   - **business rules and workflows the code enforces today**: validations, status transitions, calculations, scheduled jobs, side effects such as emails, webhooks and audit logs. Give each one a file:line.
   - the tests that cover it.

   Output goes to `system-map.md` under `## Area: <name>`: at most 60 lines, file paths and symbols, no code dumps.
4. **Inception:** as in greenfield (intent brief, requirements with AC, Mob Elaboration, risks). In addition:
   - every requirement row names the existing behaviour or business rule it changes, or says "new"
   - requirements already met by existing code are marked `exists: <path>` instead of being planned again
   - a change to an existing business rule is a `DECISION REQUIRED`, never a silent edit.

## Impact analysis (one per UOW; the orchestrator does it inline for S, co-architect for M/L)

Append to the UOW file:
```
Impact
Changes:        <behaviour, 1–2 lines>
Files:          <paths to edit> · new: <paths>
Callers:        <grep'd usages of every changed symbol / endpoint / table>
API contract:   unchanged | changed: <what> (needs approval)
DB:             none | migration: <what>, reversible: yes/no (L3)
Auth/RBAC:      none | <what> (L3)
Covered by:     <existing tests>   Missing: <regression tests to add>
Regression risk:<areas that could break>
Rollback:       <git revert / migration down / flag off>
```

## Strict rules

1. Do not remove existing functionality without the owner's approval.
2. Do not replace the existing architecture or a pattern without a written reason and an ADR.
3. Migrations are reversible where feasible; when one is not, say so in the Impact block (L3).
4. Keep existing API contracts unless the owner approves the change. Add fields; do not rename or remove them.
5. Follow the repo's conventions, even when you would do it differently. Cite the precedent you copied.
6. Every affected behaviour gets a regression test, or an explicit reason why it cannot have one.
7. Unknown behaviour is a question for the owner, never an assumption in code.
8. Destructive changes (deletes, data rewrites, dropped columns) need explicit L3 approval.

## Hybrid

`profile.md` holds a table with one row per component: `component · repo · mode · reason`. A greenfield component follows greenfield.md inside its own boundary. Wherever it touches an existing system (its API, DB or auth), the brownfield rules and the Impact block apply. The project as a whole counts as brownfield whenever any part of it is existing code.
