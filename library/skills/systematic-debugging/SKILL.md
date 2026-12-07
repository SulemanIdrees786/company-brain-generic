---
name: systematic-debugging
description: Use when a bug, test failure or unexpected behaviour appears and the cause is not yet known - find the root cause with evidence before proposing any fix. Triggers on "why does this fail", "it stopped working", "this test is red", "root cause", "P2" or "P6".
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Systematic debugging

No fix before the root cause is shown with evidence.

1. **Reproduce.** Run the exact steps or test. Record the exact error text and the command used.
2. **Narrow down.** Find the smallest input or code path that still fails. Use `git log` or `git bisect` (read-only steps) when a change is the likely cause.
3. **Form one hypothesis.** Name the cause and what evidence would prove or disprove it.
4. **Test the hypothesis.** Add a log, run a read-only query, or read the exact line. Do not change behaviour yet.
5. **Report in this order:** bug, root cause with file:line and evidence, proposed fix, the test that would prove the fix. Wait for approval before editing (L2).

## Rules

- Evidence means a real output: a log line, a payload, a test result. Not a guess.
- If three hypotheses fail, stop and report what was ruled out. Ask for the missing information.
- Failed or skipped steps go in the report, with the reason.
- Pattern check: before a fresh fix, search for how the codebase already handles the same case, and cite it (principle 10 in `company/principles.md`).
