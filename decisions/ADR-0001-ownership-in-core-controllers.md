---
id: ADR-0001
title: "Ownership enforced in custom Strapi core controllers"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** Owner scoping and 404 for foreign records live in the project and task core controllers (`factories.createCoreController`), using `backend/src/utils/ownership.ts`. All five actions are overridden; `populate` is never passed through; the task `project` relation must be a plain documentId of an owned project.

**Reason:** SEC-02, SEC-03, PRJ-05 (owner decision D3: own projects only). Lists must be scoped, which a route policy cannot do.

**Alternatives considered:**
- Route policy — can deny a request but cannot scope a list.
- Document Service middleware — implicit and also catches admin-panel calls, which should bypass ownership (D1).

**Consequences:** Every new action on these content types must be scoped by hand. Admin panel is unscoped by design.
