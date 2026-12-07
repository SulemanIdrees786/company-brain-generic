#!/usr/bin/env python3
"""Build an Odoo-ready task import CSV from a JSON row spec.

Usage:
    build_import_csv.py rows.json out.csv [--bom] [--allow-unknown-state]

rows.json:
{
  "project": "My Project",
  "rows": [
    {"title": "Parent bucket", "state": "In Progress", "tags": "Bug",
     "description": "..."},
    {"title": "[Backend] Do the thing", "description": "...",
     "parent": "Parent bucket", "tags": "Bug,Backend"}
  ]
}

Per-row keys (all optional except title): title, project, stage, state, customer,
start_date, deadline, assignees, priority, tags, description, parent.

Defaults: project "<your-project>", state "No Status", Assignees blank.

Validation exists because Odoo's importer resolves relations by name, row by row:
a parent listed after its child does not exist yet, duplicate titles make the
lookup ambiguous, and an invalid state aborts the whole import.
"""

import argparse
import csv
import json
import re
import sys

HEADER = ["Title*", "Project*", "Stage", "State*", "Customer", "Start Date",
          "Deadline", "Assignees", "Priority", "Tags", "Description",
          "Parent Tasks"]

KEY_FOR_COLUMN = {
    "Title*": "title", "Project*": "project", "Stage": "stage",
    "State*": "state", "Customer": "customer", "Start Date": "start_date",
    "Deadline": "deadline", "Assignees": "assignees", "Priority": "priority",
    "Tags": "tags", "Description": "description", "Parent Tasks": "parent",
}

VALID_STATES = ["No Status", "In Progress", "Changes Requested", "Approved",
                "Done", "Cancelled"]
DEFAULT_STATE = "No Status"      # used when the tracker has no usable status
DEFAULT_PROJECT = "<your-project>"         # the usual project; override via spec["project"]
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}( \d{2}:\d{2}:\d{2})?$")


def fail(msg):
    print(f"ERROR: {msg}", file=sys.stderr)
    sys.exit(1)


def normalize_tags(raw):
    """Collapse whitespace around commas; Odoo creates one tag per distinct string."""
    parts = [t.strip() for t in str(raw).split(",")]
    return ",".join(p for p in parts if p)


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("spec", help="path to rows.json")
    ap.add_argument("out", help="output .csv path")
    ap.add_argument("--bom", action="store_true",
                    help="write UTF-8 with BOM (kinder to Excel; Odoo handles both)")
    ap.add_argument("--allow-unknown-state", action="store_true",
                    help="permit State* values outside the standard Odoo set")
    args = ap.parse_args()

    try:
        with open(args.spec, encoding="utf-8") as fh:
            spec = json.load(fh)
    except json.JSONDecodeError as exc:
        fail(f"{args.spec} is not valid JSON: {exc}")

    rows = spec.get("rows")
    if not rows:
        fail("spec has no 'rows'")
    default_project = spec.get("project") or DEFAULT_PROJECT

    warnings, titles, out_rows = [], [], []
    seen = {}

    for idx, row in enumerate(rows, start=1):
        if not isinstance(row, dict):
            fail(f"row {idx} is not an object")
        title = str(row.get("title", "")).strip()
        if not title:
            fail(f"row {idx} has no title (Title* is required by Odoo)")
        if title in seen:
            fail(f"duplicate title {title!r} (rows {seen[title]} and {idx}) — "
                 "titles must be unique or parent lookups are ambiguous")
        seen[title] = idx

        parent = str(row.get("parent", "")).strip()
        if parent:
            if parent == title:
                fail(f"row {idx} lists itself as its parent")
            if parent not in seen:
                fail(f"row {idx} ({title!r}) references parent {parent!r}, which does "
                     "not appear earlier in the file — move the parent row above it")

        state = str(row.get("state", "") or DEFAULT_STATE).strip()
        if state not in VALID_STATES and not args.allow_unknown_state:
            fail(f"row {idx} has State* {state!r}; expected one of "
                 f"{', '.join(VALID_STATES)} (use --allow-unknown-state to override)")

        for field, label in (("start_date", "Start Date"), ("deadline", "Deadline")):
            val = str(row.get(field, "")).strip()
            if val and not DATE_RE.match(val):
                fail(f"row {idx} has {label} {val!r}; use YYYY-MM-DD "
                     "or YYYY-MM-DD HH:MM:SS")

        priority = str(row.get("priority", "")).strip()
        if priority and priority not in ("0", "1"):
            warnings.append(f"row {idx}: Priority {priority!r} — Odoo's task priority "
                            "is a star toggle, only 0 or 1 are safe")

        record = dict(row)
        record["title"] = title
        record["state"] = state
        record["parent"] = parent
        record["project"] = str(row.get("project") or default_project).strip()
        record["tags"] = normalize_tags(row.get("tags", ""))
        out_rows.append([str(record.get(KEY_FOR_COLUMN[col], "") or "").strip()
                         for col in HEADER])
        titles.append((title, parent, record["assignees"] if "assignees" in record else ""))

    encoding = "utf-8-sig" if args.bom else "utf-8"
    with open(args.out, "w", newline="", encoding=encoding) as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_MINIMAL)
        writer.writerow(HEADER)
        writer.writerows(out_rows)

    parents = {p for _, p, _ in titles if p}
    n_children = sum(1 for _, p, _ in titles if p)
    unassigned = sum(1 for _, _, a in titles if not str(a).strip())

    print(f"Wrote {args.out}")
    print(f"  {len(out_rows)} rows — {len(parents)} parent task(s), "
          f"{n_children} subtask(s), {len(out_rows) - n_children - len(parents)} standalone")
    tags = sorted({t for r in out_rows for t in r[HEADER.index("Tags")].split(",") if t})
    print(f"  tags used: {', '.join(tags) if tags else '(none)'}")
    print(f"  project: {default_project}"
          + ("  (default)" if not spec.get("project") else ""))
    print(f"  unassigned rows: {unassigned} of {len(out_rows)} "
          "(Assignees is blank by default — filled in Odoo)")
    for w in warnings:
        print(f"  WARNING: {w}")


if __name__ == "__main__":
    main()
