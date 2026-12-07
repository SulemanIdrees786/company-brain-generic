---
id: ADR-0011
title: "The shared brain holds only generic content"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** The brain is meant to be shared. Personal names, machine paths, project names, client data and personal memory can leak through it.

**Decision:** The shared brain contains no personal names, email addresses, machine paths, project or client names, internal ticket IDs, or memory of a specific person. Personal and project content stays in a private brain. Before each release, scan for these terms and fix any hit. Commits in the shared repo use the brain's own author identity, not a personal one.

**Reason:** Once published, data stays in history and can be copied, so it cannot be removed completely.

**Alternatives considered:**
- Private repo only: the brain cannot be shared.
- Redact at release time without a scan: easy to miss items, and old history keeps the data.

**Consequences:** Examples must use placeholders. Any history rewrite is a force-push and needs explicit approval.

**Links:** `README.md`, `company/engineering-standards.md` (data and secrets)
