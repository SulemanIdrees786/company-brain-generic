---
name: codebase-walkthrough
description: Explain an unfamiliar codebase or module to a developer joining the team - entry points, main flows, where to change common things, how to run and test it. Use when a developer asks how this code works, where a feature lives, or wants onboarding notes.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Codebase walkthrough

For a developer who must be productive in this code today.

## Steps

1. **Run it:** the install, run and test commands, taken from the project's own scripts or CI file.
2. **Entry points:** where a request, job or user action starts.
3. **Main flow:** the path of one common action, step by step, with file:line for each step.
4. **Data model:** the main entities and how they relate, in a short table.
5. **Where to change things:** a table of the five most common changes and the files to touch.
6. **Risky shared code:** modules many features depend on, and why changes there need care.
7. **Known gaps:** TODOs, missing tests, and anything the code does not explain.

## Rules

- Cite file:line for every claim.
- Mark anything you inferred as "Assumption".
- Read-only. Do not change code while explaining it.
