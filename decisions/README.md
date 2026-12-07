# Decisions (ADRs)

One file per decision, from `ADR-template.md`. Number = highest existing + 1. Status values: `proposed`, `approved`, `rejected`, `superseded`.

Before proposing a design, read the ADRs that touch the task. If a new decision replaces an old one, set the old one to `superseded` and reference it in `supersedes:`.

| ID | Title | Status | Date |
|---|---|---|---|
| [ADR-0007](ADR-0007-design-gate-before-ui-code.md) | No UI code before the design gate | approved | 2026-11-03 |
| [ADR-0008](ADR-0008-model-tiers-not-model-names.md) | Agents name a model tier, not a model | approved | 2026-12-07 |
| [ADR-0009](ADR-0009-tool-neutral-entry-point.md) | One tool-neutral entry point: AGENTS.md | approved | 2026-12-07 |
| [ADR-0010](ADR-0010-permission-levels.md) | Permission levels L0 to L4 with explicit approval | approved | 2026-12-07 |
| [ADR-0011](ADR-0011-generic-shared-brain.md) | The shared brain holds only generic content | approved | 2026-12-07 |
| [ADR-0012](ADR-0012-stage-gates.md) | Multi-step work passes four stage gates | approved | 2026-12-07 |
| [ADR-0013](ADR-0013-project-snapshot-before-planning.md) | Snapshot an existing project before planning changes | approved | 2026-12-07 |

ADR-0001 to ADR-0006 were removed from this shared brain because they described one project's code. Keep project decisions in the project's own repo.
