---
name: tracker-to-import-csv
description: Step 4 of the project workflow. Convert a project tracker into a CSV file for bulk import into any task tool, after checking the columns, required fields, parent-child order and duplicates. Use when the owner asks for an import CSV, or to load tasks into a task tool in bulk.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Tracker to import CSV (step 4)

The target tool's column names differ. Use the column mapping the owner provides. If none is given, ask for it before building the file.

## Steps

1. **Get the target format:** the exact column names, required columns, allowed values for status and priority, and the separator for lists (for example tags).
2. **Map** each tracker column to a target column. Columns with no target are left out and listed.
3. **Validate** before writing:
   - every required field has a value;
   - no duplicate titles or IDs;
   - allowed values only;
   - a parent row appears above its children;
   - list values use the target separator with no extra spaces.
4. **Write the CSV** in UTF-8. Offer a BOM version for spreadsheet programs that need it.
5. **Report:** rows written, rows rejected with the reason, columns dropped.

## Rules

- Do not guess a value the importer may reject. Leave it blank and list it.
- Keep one vocabulary for tags and statuses; near-duplicates create clutter.
- Import is an external write: the owner runs it or approves it (L3).
