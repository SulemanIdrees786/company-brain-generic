# Engineering Standards & Governance (ESG)

Company-wide engineering rules, kept separate from `company/engineering-standards.md` (which covers gates, commits and reports only).

Status of this folder: **Proposed**. Every rule below is `status: Proposed` until the owner approves it. Rules derived from the owner's brief are not yet verified against company repositories; the repository audit (`co-repo-auditor`) does that.

## Rule tiers

| Tier | Meaning | Agent behaviour |
|---|---|---|
| Mandatory | Must follow. Security, prohibited APIs, secret exposure, architecture boundaries, critical coding restrictions | Block or FAIL in compliance report |
| Recommended | Should follow. Best practice, reusable patterns, maintainability | WARNING, never blocks |
| Context-dependent | Use judgment. Patterns, abstraction levels, architecture styles, libraries that depend on the project | Justify in the report; never enforced as a restriction |

Full definitions and the rule ID format: `rule-tiers.md`.

## Map

| File | What |
|---|---|
| `rule-tiers.md` | Tier definitions, rule ID format, lifecycle statuses |
| `prohibited-practices.md` | Registry of forbidden practices with reason, alternative and enforcement |
| `project-audit-template.md` | Template the repo auditor fills in per repository (verified vs assumed) |
| `compliance-report-template.md` | Template the compliance agent fills in per review |

## How to use

1. **Audit a repo:** run `co-version-scout` for the versions, then fill `project-audit-template.md` (co-repo-auditor).
2. **Pick rules:** check `prohibited-practices.md` for the stack. Add a missing rule through `co-rule-author`, which leaves it Proposed.
3. **Check a change:** the compliance agent fills `compliance-report-template.md`. Only Approved rules can FAIL.
4. **While editing:** the `esg-guard` mod warns when an edit adds a pattern marked `auto`. It never blocks.

## Still to be written (only after audits)

Framework standards (Angular, React, Node/NestJS, .NET, Python, databases, API) are not written yet. They must come from audited repositories, not from assumptions. Order: audit one Angular, one React and one backend repo, then write the matching standards file for each.

## Agents and skill

- Skill: `company-engineering-governance` (`~/.claude/skills/`)
- Agents: `co-standards-orchestrator`, `co-repo-auditor`, `co-compliance`, `co-rule-author` (standard tier), `co-version-scout` (cheap tier) (`~/.claude/agents/`)
- Mod: `esg-guard` (`library/mods/esg-guard`), warn-only hook for Edit and Write
