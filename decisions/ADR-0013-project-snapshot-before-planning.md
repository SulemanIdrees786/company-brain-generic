---
id: ADR-0013
title: "Snapshot an existing project before planning changes"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** Plans made from the task text alone miss existing patterns, shared code and test commands, which causes rework.

**Decision:** Before planning a change to an existing project, build a read-only snapshot: repo map, stack and versions, entry points, config names (never values), commands, data, shared code, tests and recent history. Each item is marked verified or assumed. The owner reviews the snapshot before planning.

**Reason:** Facts from the code keep the plan consistent with what is already there.

**Alternatives considered:**
- Plan from the task text only: misses patterns and shared code.
- Read the whole repo: costly, and most of it is not relevant to the task.

**Consequences:** One extra read-only step per task. The snapshot must never include secrets or personal data.

**Links:** `company/project-visibility.md`, `company/principles.md` (rules 13 to 16)
