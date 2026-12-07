# Units of Work

The project is never one big coding task. Every piece of work is a UOW.

## Splitting rules

- One UOW = one reviewable diff, about 15 files at most: one module slice, or one end-to-end story.
- It can be tested on its own and has acceptance criteria.
- It lists its requirement IDs. A requirement may span several UOWs, but every requirement has at least one.
- `Depends` names only real blockers: shared files, a schema it needs, an API it calls.

## `P/uow.md` (index, one row per UOW)

```
| UOW | Title | REQs | Mode | Depends | Risk | Level | Model | Status |
|---|---|---|---|---|---|---|---|---|
| UOW-000 | Scaffold | - | green | - | low | L2 | cheap | Accepted |
| UOW-001 | Employee registration | R3, R4 | green | UOW-000 | med | L3 (schema) | standard | Approved |
```

Statuses: `Draft → Ready → Approved → In Progress → Review → Verified → Accepted`. Side statuses: `Blocked (reason) · Needs Changes · Rejected · Cancelled`.

Build order: run a topological sort on `Depends`. Two UOWs may run in parallel only when their file lists do not overlap **and** the owner approved parallel work. Each then gets its own git worktree (superpowers:using-git-worktrees). Otherwise they run in sequence.

## `P/uow/UOW-NNN-<slug>.md` (created when a UOW becomes Ready)

```
# UOW-NNN <title>
REQs: <ids + one-line text>        Mode: green | brown     Risk / Level: <..>
Acceptance criteria:
- [ ] <testable statement>
Design: <components, API, DB, UI touched; 5–15 lines; cite ADRs>
Impact: <brownfield block from brownfield.md, or "greenfield: none">
Plan: <files to create/edit, in order>
Tests: <unit / integration / regression to write>
Rollback: <how>
Evidence: <filled at Verified: test output line, review verdict, diff stat>
```

## `P/trace.md` (one row per requirement × UOW)

```
| REQ | UOW | Files | Tests | Status |
|---|---|---|---|---|
| R3 | UOW-001 | src/employee/register.ts | register.spec.ts | Verified |
| R9 | - | - | - | dropped (ADR-NNNN) |
```

Planning gate: run `node S/trace-check.js P/requirements.md P/uow.md`. Every ID must be in a UOW. Close: run `node S/trace-check.js P/requirements.md P/trace.md --trace`. Every ID needs a UOW and a test, or a dropped/deferred status that cites an ADR.

## Construction loop (per approved UOW)

1. **Context.** Read only the UOW file, its Impact block and the files listed in its Plan. Mark it `In Progress`.
2. **Detailed design.**
   - For L, and for any L3 UOW: show the Design + Plan as one `PROPOSED ACTION` and wait for approval.
   - For S and M, the Planning-gate approval already covered it.
3. **Implement.** co-coder (or co-mech-coder for scaffolding) follows the Plan only. Brief: the UOW file path, the conventions skill (`*` / `dev-*`), and the precedent to copy.
4. **Test.** co-test-writer writes and runs tests from the acceptance criteria, plus the regression tests in Impact.
   - A failure goes to co-failure-analyst, then co-coder.
   - The same failure twice → move up one model tier.
   - A third time → `Blocked`, and report to the owner.
5. **Review.** Run co-reviewer on `git diff` (+ co-security if the UOW touches auth, PII or payments). Check the diff's file list against the Plan; an unplanned file is a finding. Critical or High findings go back to step 3.
6. **Verify.** Fill in the UOW's Evidence, update its trace.md rows (files, tests) and set it to `Verified`.
7. **Accept.** Give the owner one line: UOW, what changed, the evidence. On "ok" → `Accepted`. A commit or push needs its own L3 approval.

Update `state.md` `next:` after each step.
