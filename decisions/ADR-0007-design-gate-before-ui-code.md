---
id: ADR-0007
title: "No UI code before the design gate"
status: approved
project: company
date: 2026-11-03
approved_by: <owner>
supersedes:
---

**Context:** Work that creates or visually changes UI can be built before the owner has seen the look, which leads to rework.

**Decision:** Work that creates or visually changes UI goes through the `company-design` skill. No frontend code is written until the owner passes the Design gate: concept approved, then design system approved once. After that, modules proceed without a new design gate unless the change is major. The owner can authorize code without the gate; that authorization is recorded in the project's decision log.

**Reason:** The owner requires professional-quality design (premium SaaS level), reviewed and approved before the development team builds it.

**Alternatives considered:**
- Approval before every page or module: slower, and repeats decisions already made in the design system.
- Approval on major decisions only: risks building on a look the owner has not seen.

**Consequences:** UI work has an extra stage and extra roles (co-creative-director, co-design-system, co-motion, co-a11y, co-design-engineer, co-design-critic). Visual QA needs a browser tool that can take screenshots; if none is available, visual QA is reported as not done.

**Links:** `library/skills/company-design/SKILL.md`, `library/skills/company/SKILL.md`
