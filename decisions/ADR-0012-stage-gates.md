---
id: ADR-0012
title: "Multi-step work passes four stage gates"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** Work that runs without checkpoints can drift from what the owner wanted, and errors are found late.

**Decision:** Every multi-step task goes through four stages: Understand, Plan, Implement and Verify. Each stage ends with the owner's approval before the next one starts. Implement covers only the approved plan. Verify shows evidence (tests, build, browser check) before any commit or PR.

**Reason:** Each gate catches a different kind of error early: wrong problem, wrong approach, unplanned changes, unverified results.

**Alternatives considered:**
- One approval for the whole task: unreviewed changes at the end.
- Approval for every line: too slow.

**Consequences:** More round-trips with the owner. Fewer changes that have to be reverted.

**Links:** `company/engineering-standards.md` (stage gates), `company/permission-policy.md`
