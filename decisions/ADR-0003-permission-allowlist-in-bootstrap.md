---
id: ADR-0003
title: "Public and Authenticated permissions set from a code allowlist at bootstrap"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** `bootstrap()` in `backend/src/index.ts` makes the Public and Authenticated role permissions match an allowlist in code on every start. Public: `auth.callback`, `auth.register`. Authenticated: `user.me` and find/findOne/create/update/delete on project and task.

**Reason:** AUTH-05, AUTH-06. A fresh `taskboard` or `taskboard_test` database must work with no admin-panel setup.

**Alternatives considered:**
- Manual admin-panel setup — fails on a fresh DB and for tests.
- Config-sync plugin — an extra dependency for one job.

**Consequences:** Permission edits in the admin panel are reverted on restart. Security-policy change: L3 approval at build (UOW-002).
