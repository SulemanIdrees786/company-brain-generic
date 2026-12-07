---
name: tasks-to-tracker
description: STEP 3 of the project workflow (doc-to-presentation → presentation-to-tasks → tasks-to-tracker → tracker-to-status-deck). Convert a task list (Markdown or Word, from Step 2) into an Excel task tracker with columns Task ID, Description, Team Member Name, Status (Not Started / Pending / In Progress / Completed / Stuck) and Comments. Use this skill whenever the user provides a task list and asks to "make the excel sheet", "create the tracker", "convert tasks to excel", or "run skill 3".
---

# Tasks to Tracker (Workflow Step 3)

Turn the Step 2 task list into a working Excel tracker the team will update day-to-day. The updated tracker later feeds Step 4 (`tracker-to-status-deck`), so column names and status values must match this spec exactly.

## Step 1 — Read the task list

Input is the Markdown or Word task list from Step 2 (either works — same content). For Word, read `/mnt/skills/public/docx/SKILL.md` for extraction. Parse out every task's ID, title, description, discipline, and reference. If the input isn't in Step 2's format (e.g., a loose bullet list), still build the tracker — assign IDs `T-001…` yourself and note it.

## Step 2 — Build the Excel tracker

Read `/mnt/skills/public/xlsx/SKILL.md` first, then create one worksheet named **Tasks** with exactly these columns, in this order:

| Column | Content |
|---|---|
| **Task ID** | From the task list (`T-001`, …) |
| **Description** | Task title + description merged into one clear cell (title first, then details) |
| **Reference** | Document/slide reference carried over from Step 2 (keeps traceability) |
| **Team Member Name** | **Leave blank** — filled manually by the Manager/Team Lead |
| **Status** | Dropdown (data validation) with exactly: `Not Started`, `Pending`, `In Progress`, `Completed`, `Stuck`. Default every row to `Not Started` |
| **Comments** | Leave blank — for the team's notes |

Formatting requirements:

- Header row: bold white text on brand colour fill (set your own, e.g. **#1F4E79**); freeze the header row.
- Sensible column widths (Description and Comments wide, with wrap text).
- Conditional formatting on Status: `Completed` green fill, `In Progress` yellow, `Stuck` red, `Pending` orange, `Not Started` no fill — so status reads at a glance.
- Add an autofilter on the header row.
- No formulas needed beyond validation/formatting; this is a manual tracker.

Optionally add a small **Legend** area (or second sheet) explaining the five status values in one line each.

## Step 3 — Deliver

- Save as `<project>-task-tracker.xlsx` in `/mnt/user-data/outputs/` and present with `present_files`.
- Summarize: number of tasks loaded, and remind that **Team Member Name** and **Comments** are intentionally blank for manual fill, with all statuses starting at `Not Started`.
- Remind the user of the next step: once the team updates the tracker, run **tracker-to-status-deck** (Step 4) with the updated file to generate the status presentation.
