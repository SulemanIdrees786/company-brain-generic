---
name: backend-test-strategy
description: Decide what to test in a backend service and at which level - unit, integration with a real database, API contract, and a few end-to-end checks - and write the tests that matter. Use when a backend developer asks what tests to write, when coverage is low, or before a release of a service.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Backend test strategy

Many fast unit tests, a solid layer of integration tests against a real database, and a few end-to-end checks.

## Levels

| Level | Tests | Rule |
|---|---|---|
| Unit | Pure logic: calculations, validation, state rules | Fast; no network or database |
| Integration | Repository and service code against a real database (a test instance) | Do not mock the database in these |
| Contract | Each endpoint's request and response shape | Fails when the API changes unexpectedly |
| End-to-end | 3 to 5 critical flows: sign-in, the main transaction, the main report | Few and stable |

## Steps

1. **List the behaviours** that would hurt if they broke: money, permissions, data loss, the main flow.
2. **Place each behaviour** at the lowest level that can prove it.
3. **Write the failing test first** where possible (see `tdd-workflow`).
4. **Make the data realistic:** the right types, edge values, empty and very large inputs.
5. **Run the suite** with the same command CI uses, and report counts.

## Rules

- Never mark a test skipped or focused to get a green run (rule TST-001).
- Tests must not depend on order or on the clock without control.
- Each bug fix comes with a test that fails without the fix.
