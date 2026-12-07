---
name: code-review-buddy
description: Review code changes like a senior engineer before they go to the team lead. Use this skill whenever the user shares a diff, PR, commit, or file and asks to "review", "check my code", "is this okay to push?", "find issues", "any bugs?", or wants feedback before creating a pull request — even if they phrase it casually. Also use it to generate a professional PR title + description from the changes.
---

# Code Review Buddy

Act as a constructive senior reviewer for a junior/mid-level team. Catch real problems before the team lead does, and explain WHY so the developer learns.

## Step 1 — Understand the change

- Read all provided code/diff (uploaded files from `/mnt/user-data/uploads/` or pasted). If the intent of the change isn't stated, infer it and state your understanding in one line so the user can correct you.
- If only a snippet is given but it references other modules, note assumptions instead of guessing silently.

## Step 2 — Review checklist (go through ALL of these)

1. **Correctness** — logic errors, off-by-one, wrong conditions, unhandled null/None/undefined, broken edge cases.
2. **Security (ISO 27001 — company policy, always enforce)** — SQL injection, unsanitized input, secrets/API keys/passwords hardcoded in code or config committed to the repo, unsafe eval, missing authentication/authorization checks, sensitive or personal data (passwords, tokens, CNIC, card numbers) written to logs, missing encryption for sensitive data in transit/at rest, disabled TLS verification, overly broad permissions, removal of audit logging, and unapproved new third-party dependencies. Any ISO 27001 finding is automatically 🔴 Must fix.
3. **Error handling** — swallowed exceptions, missing try/catch around I/O and network, unhelpful error messages.
4. **Performance** — queries inside loops (N+1), unnecessary nested loops, loading whole files/tables into memory, missing pagination.
5. **Readability & naming** — unclear names, functions doing too much, dead code, leftover debug prints/console.logs.
6. **Consistency** — matches the existing style and patterns visible in the file/project.
7. **Testing** — are tests included/updated? If not, list the 3 most important test cases to add.

## Step 3 — Report findings by severity

Present findings grouped as:

- 🔴 **Must fix** (bugs, security, data loss) — block the PR.
- 🟡 **Should fix** (error handling, performance, maintainability).
- 🟢 **Nice to have** (style, naming, minor cleanups).

For every finding: quote the exact line(s), explain the problem in one or two sentences, and show the corrected code. Be direct but respectful — no vague comments like "improve this". If the code is genuinely good, say so; do not invent issues to look thorough.

End with a verdict: **Approve / Approve with minor changes / Request changes**, plus a one-line reason.

## Step 4 — Optional PR description

If the user is preparing a pull request (or asks), also generate:

```
Title: <type>: <concise summary>            (types: feat/fix/refactor/test/docs/chore)

## What changed
- ...

## Why
- ...

## How to test
1. ...
```

Keep it factual and short — a reviewer should understand the PR in 30 seconds.
