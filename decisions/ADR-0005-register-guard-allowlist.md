---
id: ADR-0005
title: "Register guard: password ≥ 8 and body allowlist"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** A route middleware on `POST /api/auth/local/register`, attached via `backend/src/extensions/users-permissions/strapi-server.ts` (`backend/src/middlewares/register-guard.ts`), returns 400 when the password is shorter than 8 characters or the body has any key other than `username`, `email`, `password`.

**Reason:** AUTH-01, owner decision DR4 B (server-side check), security review (allowlist over denylist).

**Alternatives considered:**
- UI-only check — rejected by the owner (DR4).
- Denylist of `role`/`confirmed`/`blocked` — misses other user columns.

**Consequences:** The only custom auth code in the app; narrows the intent's "no custom auth" as the owner approved. L3 approval at build (UOW-002). The guard only covers `POST /auth/local/register`: if an admin ever enables a social login provider, users could register through it without the guard (only the `email` provider is enabled today).
