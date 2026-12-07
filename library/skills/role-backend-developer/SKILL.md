---
name: role-backend-developer
description: Working pack for a backend developer - the checks, the brain skills to use and the outputs expected for APIs, data, jobs, integrations and services. Use when the owner asks for backend work, or a backend developer starts a task, or before a backend pull request.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Role: backend developer

## Use these skills, in this order

1. `project-discovery` or `codebase-walkthrough` for an unfamiliar service.
2. `api-design-review` before changing a contract.
3. `schema-migration-safety` before any schema change.
4. `authz-permission-review` for any endpoint that reads or changes user data.
5. `background-jobs-design` for jobs and queues.
6. `third-party-integration` for outside services.
7. `backend-test-strategy` to decide the tests; `tdd-workflow` to write them.
8. `systematic-debugging` for failures; `pre-pr-review` before the pull request.

## Before a pull request, check

- Contract unchanged, or the version changed with owner approval.
- Migration reversible or backed up, and run by the owner.
- Every new route has an authorization check and a test.
- No secrets, tokens or personal data in code, logs or tests.
- Errors use the one error format; no stack traces to clients.
- Tests run and passed; counts reported.

## Outputs

Design notes for contracts and data changes, the migration plan, the test list, and the pull request description with its risks.

## Rules

- Changes to shared code, schema or auth are L2: approval first.
- Running a migration or deploying is L3/L4: the owner does it after the release check.
