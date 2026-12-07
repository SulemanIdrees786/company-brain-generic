---
name: presentation-to-tasks
description: STEP 2 of the project workflow (doc-to-presentation → presentation-to-tasks → tasks-to-tracker → tracker-to-status-deck). Convert a team briefing presentation (from Step 1) into a structured task list with task IDs, descriptions, and references back to the source document. Produces BOTH a Markdown file and a Word document. Use this skill whenever the user provides a briefing deck and asks to "convert to tasks", "break this into tasks", "make the task list", or "run skill 2" — even if the request is casual.
---

# Presentation to Tasks (Workflow Step 2)

Turn the Step 1 briefing deck into a concrete task list for the team (developers, QA, designers). Output feeds Step 3 (`tasks-to-tracker`), which builds the Excel tracker, so structure and IDs must be clean and consistent.

## Step 1 — Read the inputs

**Primary input:** the presentation (.pptx) from Step 1. Read `/mnt/skills/public/pptx/SKILL.md` for how to extract slide content, including the References slide.

**Optional input:** the original source document from Step 1.

Decide whether the original document is needed:

- **Needed** when the deck's bullets are too condensed to write useful task descriptions, or when references need precise sections/pages beyond what the References slide gives. If it's needed and not provided, ask the user for it before producing a thin task list.
- **Not needed** when the deck (especially its References slide) already carries enough detail. In that case, **explicitly inform the user** that the original document was not required for this run — the user has asked to always be told this.

If the document is provided, read it with the appropriate skill (`pdf-reading`, `docx`, or `xlsx` under `/mnt/skills/public/`) and use it to enrich descriptions and pin down exact references.

## Step 2 — Derive the tasks

Walk through every content slide and extract each actionable item as a task. Rules:

- **Coverage:** every actionable point in the deck must map to at least one task; nothing invented that isn't grounded in the deck or document.
- **Granularity:** one deliverable per task. Split slides that bundle several pieces of work; merge trivial fragments.
- **IDs:** sequential `T-001`, `T-002`, … in deck order.
- **Description:** 2–4 sentences — what to do, acceptance/definition of done if known, and any dependency on another task (mention its ID).
- **Reference (required per task):** where this task comes from — document name + section/page (preferred, from the References slide or the document itself) and/or the deck slide number, e.g. `requirements.pdf §3.2 p.7; slide 6`.
- **Discipline (suggested):** Dev / QA / Design / Cross — a suggestion only; actual assignees are filled later in the tracker.
- Include QA and Design work explicitly (test plans, verification, mockups) when the source implies it, not just development tasks.

## Step 3 — Produce BOTH outputs

Create two files with identical content:

### 3a. Markdown file (`tasks.md` or `<project>-tasks.md`)

```markdown
# Task List — [Project name]
Source: [deck filename] (+ [document filename] if used) · Generated: [date]

## T-001 — [Short task title]
- **Discipline:** Dev
- **Description:** [2–4 sentences]
- **Reference:** [doc §/page; slide N]

## T-002 — ...
```

### 3b. Word document

Read `/mnt/skills/public/docx/SKILL.md` first. Same content, formatted professionally: title page line with project name and date, one heading per task (`T-001 — Title`), labeled fields beneath. Use company brand blue #300FD9 for headings. A summary table at the top (ID | Title | Discipline) is welcome.

## Step 4 — Deliver

- Save both files to `/mnt/user-data/outputs/` and present them with `present_files` (Markdown first).
- State the task count and the Dev/QA/Design split.
- State clearly whether the original document **was used** or **was not required**.
- Remind the user of the next step: run **tasks-to-tracker** (Step 3) with this task list to generate the Excel tracker.
