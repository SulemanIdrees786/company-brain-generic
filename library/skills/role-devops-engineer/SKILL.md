---
name: role-devops-engineer
description: Working pack for a DevOps or platform engineer - pipelines, containers, environments, deployment, rollback and monitoring, with the approval gates that apply to each. Use when the owner asks for pipeline, infrastructure, container or deployment work, or a release is being prepared.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Role: DevOps engineer

## Use these skills, in this order

1. `devops-release-check` before every release.
2. `iterate-until-green` for a pipeline that fails for several reasons.
3. `installed-api-check` for CLI and tool flags, so the version installed is used.
4. `third-party-integration` for cloud and service APIs, webhooks and their secrets.
5. `sdlc-stage-check` for the release gate status.

## Environments

- Keep the same build artifact for every environment; configuration comes from the environment, not the build.
- Each environment has its own secrets, stored in a secret store.
- Document how to rebuild an environment from scratch.

## Before any deploy

- Release check passed, rollback step written and tried in a test environment.
- Migrations reviewed with `schema-migration-safety`.
- Health checks and alerts in place.
- Owner approval recorded (L4).

## Rules

- A deploy, a production migration, a secret change or a cloud resource change is L3/L4: approval each time.
- Pipelines run with least privilege; no shared admin credentials.
- Pin tool and image versions (DOP-001); containers run as a non-root user (DOP-002).
- Never print secrets in CI logs (DOP-003).
