---
id: ADR-0006
title: "JWT in localStorage, functional interceptor, 7-day expiry, 401 logs out"
status: approved
date: 2026-11-03
approved_by: <your-name>
supersedes:
---

**Decision:** The frontend keeps the Strapi JWT in `localStorage`; a functional HttpClient interceptor adds `Authorization: Bearer` (not on `/api/auth/`) and on a 401 clears the token and goes to `/login`. Strapi JWT `expiresIn: '7d'`.

**Reason:** SEC-07, AUTH-03, AUTH-04 (environment doc; owner Q5, DA1 B).

**Alternatives considered:**
- httpOnly cookie — needs custom auth endpoints (prohibited).

**Consequences:** XSS can read the token; accepted for a local learning project and recorded in the README.
