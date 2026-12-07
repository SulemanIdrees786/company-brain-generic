---
name: tdd-workflow
description: Use when adding a feature or fixing a bug in code that has a test setup - write a failing test first, then the smallest change that makes it pass. Triggers on "add tests first", "TDD", "write the test", "fix this bug with a test", or any change where the expected behaviour is clear.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# TDD workflow

1. **State the behaviour.** One or two sentences: input, expected output, the case that fails today.
2. **Find the test setup.** Use the project's own test runner and file layout (see the project snapshot). Do not add a new framework.
3. **Write the failing test.** Run it. It must fail for the reason in step 1. If it passes already, the bug or feature is not what you think: stop and report.
4. **Make the smallest change** that passes it. No extra cases, no refactors.
5. **Run the whole relevant test suite.** Report the counts and any failures, verbatim.
6. **Refactor only** if the tests stay green and the owner approved it (L2 in `company/permission-policy.md`).

## Rules

- Never weaken or delete an existing test to make a change pass. Report it instead.
- Do not mark a test as skipped or focused to get a green run (rule TST-001 in `engineering-governance/prohibited-practices.md`).
- If the project has no tests, say so and propose the smallest first test. Do not build a test framework without approval.
