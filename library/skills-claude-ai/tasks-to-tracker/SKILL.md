---
name: tasks-to-tracker
description: Step 3 of the project workflow. Turn a task list (from presentation-to-tasks) into a project tracker with one row per task - ID, status, owner placeholder, dates placeholder, dependencies and source. Use when the owner asks for a tracker, spreadsheet or board from a task list.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Tasks to tracker (step 3)

Input: the approved task list. Output: a tracker table the team can update.

## Columns

| Column | Rule |
|---|---|
| ID | Keep the task ID exactly. |
| Title | From the task list. |
| Type | feature, bug, design, test, doc. |
| Status | Not started, in progress, blocked, done. All start at "Not started". |
| Owner | Blank unless the owner named one. |
| Start, Due | Blank unless the owner gave dates. |
| Depends on | Task IDs. |
| Source | Slide or section the task came from. |

## Rules

- One row per task. Keep the order of the task list.
- Check that every dependency ID exists and that no task depends on itself.
- List blocked dependencies in a separate note for the owner.
- Pass the tracker to `tracker-to-import-csv` (step 4) or `tracker-to-status-deck` (step 5) when asked.
