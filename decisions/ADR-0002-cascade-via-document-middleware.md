---
id: ADR-0002
title: "Project delete cascades to its tasks via Document Service middleware"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** `backend/src/cascade.ts`, registered from `register()` in `backend/src/index.ts`, adds a `strapi.documents.use()` middleware that deletes a project's tasks when the project is deleted.

**Reason:** PRJ-04 (owner Q2: cascade). Strapi relations do not cascade (assumption, verified in the UOW-001 spike).

**Alternatives considered:**
- Logic in the project controller — misses admin-panel deletes.
- DB foreign key ON DELETE CASCADE — Strapi owns the schema and link tables.

**Consequences:** Covers REST and admin deletes. Raw SQL deletes bypass it. Not transactional unless the spike shows `strapi.db.transaction` works with the Document Service.
