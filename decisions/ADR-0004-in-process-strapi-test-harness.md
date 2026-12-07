---
id: ADR-0004
title: "Backend tests boot Strapi in-process with Jest + supertest on the dev database"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** Backend tests compile and load Strapi inside Jest (`--runInBand`), mount its HTTP server and call it with supertest, against the dev database `taskboardlite-1` (amended 2026-11-03 by the owner: no separate test DB; setup aborts if the DB host is not localhost; tests delete the records they create). A spike (UOW-001) proves it first; fallback: supertest against a running test instance on :1338.

**Reason:** TST-02, TST-03, TST-04, TST-05 (owner Q7, DR1 A). The environment doc requires Jest + supertest against Strapi.

**Alternatives considered:**
- Tests against the dev DB with cleanup — risks dev data (rejected in DR1).
- Running-instance only — slower and needs a second process; kept as fallback.

**Consequences:** The spike is on the critical path before the ownership code (UOW-003). It also verifies the Strapi 5 assumptions in architecture.md §11.
