---
name: minimal-context
description: Use before reading project files for any task - answering a question or changing code with the fewest tokens. Triggers on "find where", "which file", "how does X work", "where is this handled", or any task in a large repo. Reads only what the answer needs.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Minimal context

Read the smallest amount that answers the task. Go one level deeper only when the current level is not enough (levels are listed in README.md).

## Steps
1. Restate the question in one line. If it names a symbol, route, error text or id, search for that first.
2. Search before reading: Grep or Glob for the exact name, then read only the matching ranges (offset and limit), not whole files.
3. Read a whole file only when you will edit it, or when its structure is the answer.
4. Stop as soon as the answer has file:line evidence. Do not read neighbouring files "for context".
5. Use saved knowledge first: if `projects/<name>/profile.md` exists, read it before scanning code.
6. Never load whole repositories, lock files, generated code, dependency folders, build output or binaries.

## Output
The answer, with file:line references. Say which areas you did not read.

## Model
Search and lookup work fits cheap or standard. Move up a tier only when the evidence conflicts or the answer needs design judgement.
