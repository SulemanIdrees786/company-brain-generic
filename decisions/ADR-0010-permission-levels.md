---
id: ADR-0010
title: "Permission levels L0 to L4 with explicit approval"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** Agents can read, propose, edit and release. Their permission to act must be clear and must not be inferred.

**Decision:** Five levels. L0 read and L1 propose need no approval. L2 build (edits, local commits) needs approval once per plan. L3 dangerous actions (deploy, migrations, deletes, auth or secret changes, push, external writes) need approval every time. L4 release needs L3 approval plus a green release gate. Only an explicit "yes", "go", "ok", "approved" or "proceed" opens a gate. One approval covers one stage of one task.

**Reason:** Analysis can be autonomous, while changes that are hard to reverse stay under the owner's control.

**Alternatives considered:**
- Tool sandbox only: no shared rule, and differs per tool.
- Approval for every action: too slow for read-only work.

**Consequences:** Every proposal must state its level and the risk. Scope changes need a new approval.

**Links:** `company/permission-policy.md`
