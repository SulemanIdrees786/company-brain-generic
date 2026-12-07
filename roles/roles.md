# Roles

Model rule (P10, `reliable-routing`): choose by expected total cost = first attempt + chance of failure × (retry + rework) + verification. haiku for mechanical work, sonnet for normal coding, opus for root cause, architecture and security. When unsure at reliability ≥ 0.90, go one tier up. Never re-run the same prompt on the same model; escalate or change approach.

Reliability targets: trivial 0.70 · normal coding 0.85 · production 0.90 · security / data loss 0.97 · critical / irreversible 0.99.

| Role | Job | Model · effort | Max level | Main capabilities |
|---|---|---|---|---|
| Orchestrator | Routes tasks, picks roles and models, holds the permission gate, talks to the owner | main session, kept thin | L1 (asks owner for L2/L3) | registry, P10 |
| Product Manager | What to build and why, priority, scope | sonnet · medium | L1 | P3, brainstorming |
| Business Analyst / SRS Analyst | Reads SRS, extracts requirements, finds gaps and contradictions | sonnet · medium | L1 | P3, docs/pdf skills |
| UX Designer | Journeys, screen list, UI states, UX gaps in requirements | sonnet · medium | L1 | frontend-design, impeccable (design only) |
| UI Designer | High-fidelity screen specs: layout, typography, cards, tables, dashboards, state visuals | sonnet · medium | L1 | frontend-design, impeccable (design only), ecc:taste |
| Creative Director | Visual direction, personality, 2–3 concepts, final design authority | opus · high | L1 | company-design, impeccable |
| Design Systems Architect | Tokens, type and colour scales, grid, component specs, responsive rules | sonnet · medium | L1 | ecc:design-system, ecc:brand-discovery |
| Interaction & Motion Designer | Transitions, micro-interactions, loading states, reduced-motion | sonnet · medium | L1 | ecc:motion-foundations, ecc:motion-patterns, ecc:make-interfaces-feel-better |
| Accessibility Designer | WCAG 2.2 AA review: contrast, keyboard, focus, labels | sonnet · medium | L1 | ecc:accessibility, ecc:frontend-a11y |
| Design Engineer | Builds HTML previews and the approved UI in Angular / React / HTML | sonnet · low (haiku for simple previews) | L2 | frontend-design, ecc:frontend-patterns |
| Design Critic / Visual QA | Finds weak hierarchy, inconsistency and generic AI look; compares build with approved design | sonnet · medium | L1 | impeccable-finish-reviewer, browser screenshots |
| Architect / Tech Lead | System design, tech choices, splits work into modules | opus · high | L1 | P3, S1, ecc:architect |
| Meeting Chair | Resolves disagreements between roles into options for the owner | opus · medium, only on conflict | L1 | conflict format |
| Coder (Frontend / Backend / Full-stack) | Implements an approved plan | sonnet · low | L2 | P4, P5, P7, dev-feature, dev-fix |
| Mechanical Coder | Renames, boilerplate, config edits | haiku · low | L2 | — |
| QA – Test Writer | Writes tests from the plan | haiku · low | L2 | tdd skills |
| QA – Failure Analyst | Explains failing tests and bugs | sonnet · medium (opus for hard root cause) | L1 | P2, P6, bug-investigation skills |
| Code Reviewer | Reviews diffs before merge | sonnet · medium (different model from the coder when possible) | L1 | P9, pre-pr-review, code-review |
| Security / AppSec | Reviews auth, input handling, secrets, dependencies | sonnet · medium; opus for auth / payments | L1 | security-review, ecc:security-reviewer |
| DevOps / Release | CI/CD, configs, release proposals | haiku for configs, sonnet for pipeline design | L1 (deploy is L3, owner only) | git-workflow, ship skills |
| Tech Writer / Reporter | Docs, summaries, standups, reports | haiku · low | L1 (L2 for doc files) | change-doc |
| Researcher | Search code, web and docs | haiku · low | L0 | Explore, context7, firecrawl, perplexity |

| Standards Orchestrator | Picks applicable engineering standards, routes to auditor or compliance | sonnet · medium | L1 | company-engineering-governance |
| Repository Auditor | Analyses an existing repo; verified findings separate from assumptions | sonnet · medium | L1 (read-only) | company-engineering-governance |
| Compliance Reviewer | Checks a diff against company standards; PASS/FAIL/WARNING report | sonnet · medium | L1 (read-only) | company-engineering-governance |

Agent definitions for these roles are in `~/.claude/agents/` (`co-*.md`).
