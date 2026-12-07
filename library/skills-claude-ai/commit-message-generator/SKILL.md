---
name: commit-message-generator
description: Write a clean Conventional Commits message from a diff or a description of the change. Use when the owner says commit message, what should I commit this as, or pastes a diff and asks for a commit.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Commit message generator

## Format

```
<type>(<scope>): <subject in the imperative, 72 characters or fewer>

<body: why the change was needed, and what changed, wrapped at 72>

<footer: issue or ticket reference, breaking change note, if any>
```

Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `chore`, `build`, `ci`, `revert`.

## Steps

1. Read the diff. Note the purpose, not the lines.
2. Pick one type. If the diff does two things, suggest two commits.
3. Write the subject: what the commit does, in the imperative ("add", "fix", "remove").
4. Write the body only if the reason is not obvious from the subject.

## Rules

- No AI attribution lines (no `Co-Authored-By` or "generated with" text), unless the owner's rules say otherwise.
- Do not invent ticket numbers. Leave a placeholder if the owner gave none.
- Output one message in a code block, ready to paste.
