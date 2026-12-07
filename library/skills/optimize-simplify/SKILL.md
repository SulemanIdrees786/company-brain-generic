---
name: optimize-simplify
description: Use when existing code is slow, overly complex, duplicated, or makes excessive/duplicate API or DB calls (N+1, repeated loops, redundant queries, unnecessary renders), or when the user says "P8", "optimize", "simplify this", "make it faster" about a specific code area.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Optimize / Simplify (P8)

Only **high-confidence** improvements. Behavior must stay identical.

## Steps
1. Read the area and its callers. Measure or reason about cost concretely (calls per request, loop sizes, query count).
2. **Explain first**: list each opportunity → why it's worth it → expected gain. Drop low-value or speculative ones.
3. Implement only the worthwhile changes.
4. Review for regressions: same outputs, same error handling, same side effects. Run tests if they exist.

## Look for
Duplicate API calls · N+1 / per-row queries · queries inside loops · repeated tree traversal · recomputing the same value · unnecessary Angular change detection / re-renders · un-unsubscribed subscriptions · dead or redundant branches.

## Rules
- Preserve existing behavior. No new dependencies. No unrelated refactoring.
- If the gain can't be shown (numbers or clear call-count reduction), say so instead of changing code.
- For a pure readability cleanup of a recent diff, `/simplify` also works.
