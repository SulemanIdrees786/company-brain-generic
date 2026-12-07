---
name: performance-optimizer
description: Analyze and optimize slow code, queries, endpoints, or pages. Use this skill whenever the user says code is "slow", "taking too long", "laggy", "high memory/CPU", "timeout", asks to "optimize", "improve performance", "make it faster", or shares profiler output, slow query logs, or response-time numbers — even casually. Also use it to review code specifically for performance before deployment.
---

# Performance Optimizer

Make code measurably faster without breaking it. Optimize based on evidence, not superstition — and never sacrifice correctness or security for speed.

## Step 1 — Establish the baseline

- Read the code (from `/mnt/user-data/uploads/` or pasted) and any measurements the user shared (profiler output, slow query log, response times).
- If no numbers exist and the code is runnable in the container, **measure it yourself** (`time`, `timeit`, `console.time`, `EXPLAIN` for SQL) with realistic-sized fake data. Never benchmark with 5 items when production has 50,000.
- State the baseline clearly: "current: ~X ms / N queries / Y MB".

## Step 2 — Find the real bottleneck (in priority order)

1. **Algorithmic complexity** — O(n²) loops, repeated searches in lists instead of sets/maps, sorting inside loops.
2. **Database** — N+1 queries (query inside a loop), missing indexes, `SELECT *`, missing pagination, fetching then filtering in code instead of in SQL.
3. **I/O and network** — sequential calls that could be parallel/batched, missing caching, re-reading files, chatty APIs.
4. **Memory** — loading entire files/tables into memory, unnecessary copies of large structures, leaks (unclosed connections/handles).
5. **Frontend (if applicable)** — unnecessary re-renders, unbundled/unlazy assets, blocking scripts.

Micro-optimizations (string concat style, ++i vs i++) come LAST and usually not at all — say so if the user asks for them prematurely.

## Step 3 — Optimize and prove it

- Apply fixes one at a time, highest-impact first. Keep behavior identical — outputs must match before/after.
- Re-measure after each change when runnable. If not runnable, give the expected complexity improvement (e.g., O(n²) → O(n)).
- **Never** trade away for speed: input validation, authorization checks, encryption, audit logging (ISO 27001). Caching sensitive/personal data needs an explicit warning about storage location and expiry.

## Step 4 — Deliver a performance report

- Save optimized file(s) to `/mnt/user-data/outputs/` (same filenames) and present them.
- Report table: change → before → after → improvement (e.g., "N+1 fix: 120 queries → 2 queries, 3.4s → 0.2s").
- List what was intentionally NOT changed and why.
- Note any follow-ups needing infrastructure (add DB index, enable Redis, CDN) that the team lead must approve.
