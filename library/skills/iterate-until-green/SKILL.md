---
name: iterate-until-green
description: Use when a task has a runnable check (tests, build, lint) and the fix may take several attempts - change, run the check, read the error, repeat until it passes or a stop rule triggers. Triggers on "keep going until the tests pass", "fix until green", "retry the build", "run it until it works".
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Iterate until green

A bounded fix loop. It stops on evidence, not on hope.

## Before the first cycle

- The plan is approved (L2 in `company/permission-policy.md`). Each cycle may edit only the files named in that plan.
- Name the check: the exact command, and what "pass" means.

## Stop rules (any one ends the loop)

- **5 cycles** used.
- **The same error appears twice in a row.** Stop and report. Do not try a third variant of the same idea.
- **The next step is an L3 action** (deploy, push, migration, delete, external write). Ask first.
- **The only way to pass is to change a test, skip a test or weaken an assertion.** Stop and report it. Never do it.

## Each cycle

1. Run the check. Record the exact output.
2. Make one change, scoped to the error shown.
3. Run the check again.
4. Log the cycle: number, change, result.

## Done means

- The check passes, and its output is shown.
- For tests: the whole relevant suite ran, not only the one test that failed.

## Report

Cycles used, final output, files changed, and anything still failing with the reason. Failed or skipped steps are reported, never left out.
