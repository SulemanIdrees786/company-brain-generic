---
name: tracker-to-import-csv
description: STEP 4 of the project workflow (doc-to-presentation → presentation-to-tasks → tasks-to-tracker → tracker-to-import-csv → tracker-to-status-deck). Convert the Excel task tracker (or the Step 2 task list) into an Odoo-ready task import CSV with the columns Title*, Project*, Stage, State*, Customer, Start Date, Deadline, Assignees, Priority, Tags, Description, Parent Tasks — including parent/subtask hierarchy. Use this skill whenever the user asks for an "import CSV", "Odoo CSV", "csv for importing tasks", "upload tasks to Odoo", "import file for the tracker", or "run skill 4" — even if phrased casually.
---

# Tracker to Import CSV (Workflow Step 4)

Turn the Step 3 tracker into a CSV that can be uploaded directly through Odoo's
**Project → Tasks → Favorites → Import records** wizard, so nobody has to retype
tasks into Odoo by hand. Odoo's importer is strict about column names and resolves
relations by name, so most of the value of this skill is producing a file that
imports cleanly on the first attempt instead of failing halfway through.

## Step 1 — Read the input

**Preferred input:** the Excel tracker from Step 3 (columns: Task ID, Description,
Reference, Team Member Name, Status, Comments). Read
`/mnt/skills/public/xlsx/SKILL.md` for parsing.

**Also acceptable:** the Step 2 task list (Markdown or Word), or a loose list the
user pastes. Everything below still applies; you just won't have assignees or
statuses to carry over.

Then settle two things before generating anything:

- **Project name** — this fills `Project*` on every row and must match the project
  in Odoo exactly, or the import fails. Default to **`<your-project>`**; there's no need to ask
  unless the user mentions a different project or the tracker clearly belongs to
  another one. State which project you used when delivering, so a wrong default is
  easy to catch.
- **Hierarchy** — see Step 2.

Assignees stay blank — the team is assigned inside Odoo after the import — so don't
hold up the CSV waiting for names.

## Step 2 — Decide the hierarchy

Odoo tasks support parent/subtask nesting, and the user's example groups a set of
related items under one summary task. Group when it helps the team navigate:

- **Group** when tasks fall into natural buckets — one source document or version,
  one module, one epic/feature. Create one parent row per bucket whose Description
  summarizes what the bucket covers and how many subtasks it has.
- **Stay flat** (no parent rows, `Parent Tasks` empty everywhere) when there's only
  one bucket or fewer than about 6 tasks — a parent that wraps everything adds a
  click without adding information.

Two mechanical rules that matter for the import to work:

- A child references its parent by the parent's **exact `Title*` text**. Any
  mismatch and Odoo either errors or silently creates a stray task.
- **Every parent row must appear above its children** in the file. Odoo resolves
  the relation row by row, so a parent defined later doesn't exist yet.

Titles must be unique across the whole file for the same reason — two tasks named
"Fix save bug" make the parent lookup ambiguous.

## Step 3 — Map the columns

| CSV column | What to put in it |
|---|---|
| `Title*` | Short imperative title, ~4–10 words. Prefix with the discipline in brackets when it aids scanning — `[Backend]`, `[Frontend]`, `[QA]`, `[Design]`. Parent rows get a plain bucket title. |
| `Project*` | `<your-project>` by default — same value on every row. Only use something else when the user names a different project. |
| `Stage` | **Leave blank by default.** Odoo matches this against the project's existing kanban stages; an unknown stage name breaks the import. Fill it only when the user confirms their stage names. |
| `State*` | Default `No Status` — use it whenever the tracker has no usable status for a row, which is the normal case for a fresh import. Otherwise map the tracker Status: `Not Started` → `No Status`; `Pending`/`In Progress` → `In Progress`; `Completed` → `Done`; `Stuck` → `Changes Requested`. |
| `Customer` | Blank unless the user names a customer |
| `Start Date` / `Deadline` | Blank unless the tracker actually has dates. Format `YYYY-MM-DD` (or `YYYY-MM-DD HH:MM:SS`) — never invent dates. |
| `Assignees` | **Blank by default** — assignment happens in Odoo after the import, so don't populate this unless the user explicitly asks to carry over **Team Member Name**. When they do, the value must match the Odoo user's name exactly (comma-separate multiple), and any name you can't verify is worth flagging rather than guessing. |
| `Priority` | Blank by default. Odoo's task priority is a star toggle — only `0` (normal) or `1` (starred/high) are safe values. |
| `Tags` | Comma-separated, no spaces around commas: `Bug,Backend`. Derive from work type (`Bug`, `Feature`, `Enhancement`) plus discipline (`Backend`, `Frontend`, `QA`, `Design`). Keep the vocabulary small and consistent — Odoo creates a new tag per distinct string, and near-duplicates like `Front-end` vs `Frontend` clutter the project. |
| `Description` | The full task detail: what to do, and acceptance criteria if known. End with a trace line so the Odoo task points back to the tracker, e.g. `Ref: T-004 · requirements.pdf §3.2 p.7`. Odoo's template has no Task ID column, so this trace line is the only link back — always include it. |
| `Parent Tasks` | Parent's exact title for child rows; blank for parents and flat tasks |

Keep descriptions as plain single-paragraph text. The importer treats the cell as
text, and embedded newlines make the CSV harder for the user to eyeball in Excel
before uploading.

## Step 4 — Build the CSV with the bundled script

Write the rows as JSON, then run the script — it enforces the header order, checks
parent references and ordering, validates `State*`, catches duplicate titles, and
handles quoting/encoding, which is exactly the part that's easy to get subtly wrong
by hand:

```bash
python3 /mnt/skills/user/tracker-to-import-csv/scripts/build_import_csv.py \
    rows.json /mnt/user-data/outputs/<project>-odoo-tasks-import.csv
```

`rows.json` format — only `title` is required per row. Omitted fields render blank,
and omitting `state` gives `No Status`, so a minimal row is usually just title,
tags, description and parent:

```json
{
  "project": "<your-project>",
  "rows": [
    {"title": "Dynamic Tables Bugs - v3", "tags": "Bug",
     "description": "Bug list from Bugs_dynamic_tables_v3.pdf. 15 subtasks total."},
    {"title": "[Backend] Enable Populate button for subcontractor table",
     "tags": "Bug,Backend",
     "description": "Populate button does not enable for the subcontractor table. Ref: T-001 · Backend #1 (v3)",
     "parent": "Dynamic Tables Bugs - v3"}
  ]
}
```

The script exits non-zero and explains the problem if a check fails — fix the JSON
and rerun rather than editing the CSV by hand, so the file stays consistent.

Run `--help` for the optional flags (`--bom` for Excel-friendly encoding,
`--allow-unknown-state` when the user's Odoo has customized states).

`No Status` is the default because a freshly imported task hasn't been triaged yet.
If the user's Odoo rejects that value on import, their instance uses a different
state vocabulary — ask them which values their state field offers and pass
`--allow-unknown-state` to use them.

## Step 5 — Deliver

- Save to `/mnt/user-data/outputs/<project>-odoo-tasks-import.csv` and present it
  with `present_files`.
- Report: total rows, how many are parents vs subtasks, and the tag vocabulary used.
- Say which project name went into `Project*` (normally `<your-project>`) so a wrong default
  is caught before the upload, and flag anything else the user must fix first.
- Give the import path in one line: Odoo → Project → Tasks → Favorites →
  Import records → upload the CSV → confirm the auto-matched columns → Import.
  Suggest testing with "Test import" first if the batch is large.
- Point to the next step: once the team works in Odoo and the tracker is updated,
  run **tracker-to-status-deck** (Step 5) to generate the status presentation.

A blank `assets/odoo-tasks-import-template.csv` (header row only) is bundled if the
user wants an empty template to fill in manually.
