---
name: dev-feature
description: Use when the user asks for a new feature or behavior change in a repo and wants it carried through with approval gates - "/dev-feature", "build this feature", "make subcontractor table work like cardinality". For a plan only, use plan-before-coding; for bugs, use dev-fix.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:git; binary:node"
---

# Feature — requirements → plan → implement → verify

Each gate **stops and waits** for the user's explicit approval.

## Steps
1. **Requirements** — restate the ask in 3–5 bullets: scope, which tables/cases are in and out, which app (client / admin / backend, and their ports). Ask every open question at once.
   **GATE 1:** wait for confirmation.
2. **Plan** — follow `plan-before-coding` (cite the existing similar implementation; files, integration, reuse, risks).
   **GATE 2:** wait for OK.
3. **Implement** — minimal changes, existing patterns, only the agreed scope.
4. **Verify** — ask which port to test on, then follow `dev-browser-testing` (confirm the server serves the new code first). Run `pre-pr-review` on the diff.
   **GATE 3:** report results; wait before committing.
5. **Deliver** — commit message + short summary. Offer `/dev-ship` and `/change-doc`.
