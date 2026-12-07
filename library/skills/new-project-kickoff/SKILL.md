---
name: new-project-kickoff
description: Start a brand-new project or product - problem, users, scope, MVP cut, stack choice, repository setup and first milestone - before any code is written. Use when the owner says start a new project, a new product or a system from scratch. For the full lifecycle, hand over to company-dlc.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# New project kickoff

A short, decision-first start. Code comes after the owner approves the scope.

## Steps

1. **Problem:** one paragraph on the problem and what success looks like, in measurable terms if possible.
2. **Users:** the main users and their top three jobs.
3. **Scope:** an in-scope and an out-of-scope list.
4. **MVP:** the smallest set of features that proves the core job works.
5. **Stack:** two or three options with trade-offs, checked against the requirements. Recommend one and give the version.
6. **Repository setup checklist:** README, licence placeholder, lint and test commands, CI skeleton, environment template (names only, no values), ignore file for local and secret files.
7. **First milestone:** three to five tasks with exit criteria.
8. **Risks and open questions.**

## Rules

- No code until the owner approves the scope (see `requirements-grilling`).
- No secret values in any file. Use placeholders.
- Keep the output to about two pages.
- For a full lifecycle with gates and traceability, use `company-dlc`.
