---
name: commit-message-generator
description: Write clean Conventional Commits messages from a diff or change description. Use this skill whenever the user says "commit message", "what should I commit this as", "commit likho", or pastes `git diff` / `git status` output wanting to commit — even with no other instructions. Also use it to rewrite a vague commit message ("fixed stuff") into a proper one, or to split staged changes into multiple logical commits.
---

# Commit Message Generator

Generate Conventional Commits messages that make `git log` readable and future debugging easier. Ground every word in the actual changes.

## Step 1 — Read the changes

Accept `git diff`, `git status`, changed file list, or the developer's plain description. Determine what actually changed and why (infer the why from context; ask only if truly ambiguous).

## Step 2 — Write the message

Format (Conventional Commits):

```
<type>(<scope>): <summary in imperative mood, lowercase, no period, ≤ 72 chars>

<body — only when the change needs explanation: WHY it was made,
what approach was taken, side effects. Wrap at ~72 chars.>

<footer — only when applicable: "BREAKING CHANGE: ...", "Refs: T-014", "Fixes #123">
```

Types: **feat** (new feature) · **fix** (bug fix) · **refactor** (no behavior change) · **perf** · **test** · **docs** · **style** (formatting only) · **chore** (build/deps/config) · **ci**.

Rules:
- Imperative mood: "add validation to signup form", not "added" or "adds".
- Summary describes the change, not the file: `fix(auth): reject expired JWT tokens` not `fix: updated auth.py`.
- One logical change per commit. If the diff mixes unrelated changes (e.g., a bug fix + formatting of another file), output **multiple commit messages** and list which files/hunks belong to each, with the `git add` commands to stage them separately.
- Reference the task ID (T-xxx) in the footer when the user mentions one.

## Step 3 — Safety check (ISO 27001)

Before finalizing, scan the diff for: hardcoded secrets/API keys/passwords, `.env` or credential files being committed, and real personal data in fixtures. If found, warn the user in bold to unstage and fix BEFORE committing — a secret in git history stays there forever and must be rotated.

## Step 4 — Deliver

Output each commit message in its own code block for copy-paste, plus the exact `git commit -m` command(s) (use `-m` twice or a heredoc for multi-line bodies).
