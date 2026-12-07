---
name: dev-fix
description: Use when the user pastes a bug (network payload, console output, record id, Roman Urdu like "save ni hoi") and wants it taken end to end - investigate, fix, test in the browser, review, commit message - or says "/dev-fix", "full bug flow", "fix and test". For investigation only, use dev-bug-investigation.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:git; binary:node"
---

# Fix — end-to-end bug workflow

Orchestrates existing skills. Each gate **stops and waits** for the user's explicit go-ahead; never skip a gate on your own.

## Steps
1. **Investigate** — follow `dev-bug-investigation`. Report short: bug, root cause (file:line), proposed fix (1–3 lines), existing pattern cited.
   **GATE 1:** "Fix karun?" → wait.
2. **Fix** — change only the essential lines, only the reported case.
3. **Pick the app/port** — **GATE 2:** ask which app to test:
   | App | Command | URL |
   |---|---|---|
   | Client frontend | `npm start` | http://localhost:4200 |
   | Admin frontend (if any) | `npm run start:admin` | http://localhost:4201 |
   | Backend | `npm run develop` | http://localhost:1337 |
   Suggest the likely one from step 1, but wait for the answer.
4. **Test** — follow `dev-browser-testing`. Before re-running the scenario, confirm the running server serves the edited code (fetch the changed bundle/endpoint and grep for the new symbol; touch the file if stale). Ask the user to log in; never type credentials. Report expected vs actual with payload evidence.
5. **Review** — run `pre-pr-review` on the diff. Report findings only.
   **GATE 3:** "Commit karun?" → wait.
6. **Deliver** — commit message (Conventional Commits, scope = module, no Claude attribution) + 2-line problem/solution summary. Offer `/dev-ship` for branch/push/PR.

## Red flags
- Editing before Gate 1, committing before Gate 3
- Testing on a port the user didn't confirm
- Saying "fixed" without re-running the scenario on fresh code
