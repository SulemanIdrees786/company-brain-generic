---
name: role-qa-engineer
description: Working pack for a QA engineer or test engineer - test planning, traceability from requirements to tests, bug reports, regression checks and release sign-off. Use when the owner asks for test planning, bug triage, a regression run, or a QA sign-off.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Role: QA engineer

## Use these skills, in this order

1. `requirements-grilling` or `legacy-requirements-recovery` to get testable acceptance criteria.
2. `backend-test-strategy` to choose the test level for each behaviour.
3. `tdd-workflow` for the tests developers write; `co-test-writer` for test code.
4. `bug-root-cause-analyzer` for a bug that reached production.
5. `sdlc-stage-check` for the test gate status before release.

## Traceability

Every requirement has at least one test, or a stated reason why not. Keep the table: requirement ID, test IDs, status.

## Bug report must include

Steps to reproduce, expected result, actual result, environment and version, evidence (log, screenshot, payload), severity and the requirement it breaks.

## Release sign-off

- Test run results with counts, from the release build.
- No open High-severity defects; known Medium and Low defects listed.
- Skipped or focused tests counted and explained (TST-001).
- Statement of what was not tested, and why.

## Rules

- Do not sign off a release you did not test. Mark untested areas NOT CHECKED.
- Do not weaken a test to make it pass; report the failure.
- Bugs are reported, not fixed, unless the owner asks for the fix.
