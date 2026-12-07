---
name: feedback-check-existing-pattern
description: "Before building a new fix/pattern, check whether an equivalent pattern already exists elsewhere in the codebase and reference it"
metadata: 
  node_type: memory
  type: feedback
  modified: 2026-09-04T08:08:11.429Z
---

Before proposing or implementing an unusual or novel design pattern (e.g. performing saves inside GET endpoints, custom caching, non-standard state handling), first search the codebase to see if an equivalent pattern already exists and cite that reference as justification.

**Why:** Established codebases have conventions; the user wants consistency with precedent rather than ad-hoc solutions.
**How to apply:** Grep/search for existing precedent first. If found, cite it when proposing the approach. If none exists, explicitly flag it as a new pattern for approval before proceeding. Related: .

