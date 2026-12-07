---
name: role-frontend-developer
description: Working pack for a frontend developer - the design, state, accessibility and performance checks, and the brain skills to use for UI work. Use when the owner asks for frontend or UI work, or a frontend developer starts a task or prepares a UI pull request.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Role: frontend developer

## Use these skills, in this order

1. `design-reference-scan` for references; `company-design` for any new or visually changed screen (its Design gate applies, ADR-0007).
2. `installed-api-check` before calling a library API, so the version in the project is used.
3. `tdd-workflow` for component logic; `iterate-until-green` for a build or test that needs several fixes.
4. `performance-optimizer` when a page is slow.
5. `pre-pr-review` before the pull request.

## Every screen must handle

- **Loading**, **empty**, **error** and **no permission** states.
- Keyboard use, focus order, labels and contrast (WCAG 2.2 AA; see `co-a11y`).
- Long text and small screens.

## Before a pull request, check

- No business rules in templates (ANG-005 for Angular, or the equivalent for the framework).
- No `any` types without a written reason (ANG-004).
- No `::ng-deep` or equivalent global style overrides (ANG-001).
- Lists use stable keys (RCT-003).
- Images and bundles are not larger than needed; the page was measured, not guessed.
- Tests cover the component's states, not only its happy path.

## Outputs

The screens and states covered, the accessibility check result, the measured page timing before and after, and the pull request description.

## Rules

- No frontend code for a new or visually changed screen before the owner passes the design gate.
- Never copy a competitor's branding or assets (see `design-reference-scan`).
