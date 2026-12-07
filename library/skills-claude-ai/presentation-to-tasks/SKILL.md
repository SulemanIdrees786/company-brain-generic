---
name: presentation-to-tasks
description: Step 2 of the project workflow. Turn a team briefing outline (from doc-to-presentation) into a task list with IDs, acceptance criteria, dependencies and source traces. Use when the owner asks to turn a briefing or presentation into tasks.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Presentation to tasks (step 2)

Input: the approved briefing outline. Output: a task list that a team can work from.

## Steps

1. **Take each slide** and list the work it implies.
2. **Write each task** with: ID (T-001, T-002 ...), title in the imperative, description, acceptance criteria (testable), type (feature, bug, design, test, doc), and the source slide.
3. **Add dependencies:** a task that needs another is listed with its ID.
4. **Split** any task that cannot be finished in a few days into smaller tasks.
5. **Mark gaps:** a slide with no clear work becomes an open question, not a task.

## Output

A Markdown table of tasks, then the list of open questions.

## Rules

- Every task traces to a slide.
- Do not assign people or dates. Leave placeholders for the owner.
- Pass the list to `tasks-to-tracker` (step 3) only after the owner approves it.
