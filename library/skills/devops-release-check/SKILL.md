---
name: devops-release-check
description: Check a release or deployment path for pipeline gaps, unsafe deploys, missing rollback, weak secret handling and missing monitoring, before a release or when setting up CI/CD. Use when the owner asks for a DevOps review, a release check, or help setting up a pipeline.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# DevOps release check

Read-only review. A deploy is an L4 action: it needs owner approval and a green release gate.

## Checklist

| Check | What good looks like | Rule |
|---|---|---|
| Build | Reproducible: lock file committed, versions pinned | |
| Tests | Run in CI on every change; a failure blocks the release | |
| Images | Base images pinned to a version or digest, not `latest` | DOP-001 |
| Containers | Run as a non-root user | DOP-002 |
| Secrets | Come from a secret store; never printed in logs | DOP-003, SEC-001 |
| Migrations | Reversible, or a backup exists before running | |
| Rollback | A written rollback step that has been tried | |
| Health | Health check endpoints and deploy waits for them | |
| Monitoring | Logs, error tracking and an alert for the main failure | |
| Approval | Owner approval and the release gate are recorded | L4 |

## Steps

1. Read the pipeline and deploy configuration files.
2. Mark each check PASS, FAIL, or NOT CHECKED, with the file or command as evidence.
3. Give a release recommendation: release, release with named risks, or hold.

## Rules

- Never run a deploy, a migration or a secret change from this check.
- Record every command you ran and its result.
- A check you could not run is NOT CHECKED, never PASS.
