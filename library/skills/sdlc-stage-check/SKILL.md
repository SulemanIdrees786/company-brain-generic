---
name: sdlc-stage-check
description: Check where a project stands in the software development lifecycle (idea, requirements, design, build, test, release, run) and which gate artifacts are missing before the next stage. Use when the owner asks what stage a project is in, what is missing before moving on, or wants a lifecycle status.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# SDLC stage check

Read-only status. For running the full AI-DLC lifecycle with gates, use `company-dlc`.

## Steps

1. **Find the current stage** from evidence: tickets, branches, documents, CI status, recent commits.
2. **Check each gate:**

| Stage | Gate artifact |
|---|---|
| Requirements | Requirements list with acceptance criteria, approved by the owner |
| Design | Architecture note and decision records for major choices |
| Build | Code reviewed, tests written and passing |
| Test | Test report with no open High-severity defects |
| Release | Release check passed, rollback plan written, owner approval |
| Run | Monitoring in place, runbook written, owner named |

3. **Status table:** gate, status (Met, Missing, Unknown), evidence.
4. **Next step:** the missing artifacts for the next stage, and the owner decisions needed.

## Rules

- Mark a gate Met only with evidence. "Probably done" is Unknown.
- Do not move a project forward; report the status only.
