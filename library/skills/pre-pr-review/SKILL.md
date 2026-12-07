---
name: pre-pr-review
description: Use when the user wants their own changes reviewed before opening or merging a PR - "P9", "review my changes", "PR review", "is this safe to push", "check before PR" - in the repos or any repo with uncommitted, staged, or branch changes.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# PR Review (P9) — report only, do not modify code

## Steps
1. Get the diff: `git status`, `git diff` + `git diff --staged`, or `git diff <base>...HEAD` for a branch (base = the feature branch it came from).
2. Read the changed code **in context** (callers, related services, the other repo's side of the API).
3. Check each area; report only high-confidence, actionable findings.

| Area | Check |
|---|---|
| Correctness | logic errors, wrong assumptions |
| Regressions | existing behavior broken |
| API / Data flow | frontend↔backend contract mismatch, missing error handling |
| Validation | missing/incorrect input validation |
| Permissions / Security | auth gaps, cross-company/tenant data exposure |
| Error handling | unhandled errors, silent failures |
| Performance | duplicate API calls, N+1, unnecessary renders |
| Edge cases | null, empty, concurrent, large data |
| Unnecessary code | overcomplicated / redundant |
| Reusability | should an existing utility/service have been used? |

## Output — one entry per finding, most severe first
```
[Severity: Critical|High|Medium|Low] path/file.ts:LINE
Issue: what is wrong (+ concrete failing scenario)
Fix: concrete suggestion
```
No findings → exactly: **"No high-confidence issues found."**

Do not edit files. Critical/High must be fixed before merge. For a deeper multi-agent review use `/code-review high`.
