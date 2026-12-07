---
name: performance-optimizer
description: Find and fix the cause of slow code, slow queries, slow endpoints or slow pages. Use when the owner says code is slow, taking too long, laggy, using too much memory or CPU, or timing out. Measures before and after each change.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Performance optimizer

Measure first. Change one thing. Measure again.

## Steps

1. **Define the symptom:** what is slow, how slow now, and the target.
2. **Measure the baseline:** run the same action several times and record the median. Use the project's profiler, query log or timing output.
3. **Find the bottleneck:** the slowest step, not the most complex code. Typical causes: queries in a loop, missing index, large payload, repeated work, blocking calls.
4. **Propose one fix** with the expected gain, marked "Estimated".
5. **Apply it** (after approval), then measure again with the same method.
6. **Report:** before and after numbers from the measurements, and what was not improved.

## Rules

- Never report a gain you did not measure.
- Do not optimise code that is not on the slow path.
- Keep a fix only if it helps. Revert it otherwise and say so.
