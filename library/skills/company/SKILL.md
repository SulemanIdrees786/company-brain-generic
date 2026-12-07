---
name: company
description: Use when the user says "/company <task>", "company mode", "give this to the team", "team se karwao", or wants a task handled by the AI company roles (PM, BA, Architect, Coder, QA, Reviewer, Security, DevOps) with model routing, role meetings and permission gates. For an SRS/spec document to turn into modules and code, use company-srs; for a full team documentation pack from an SRS, use srs-docs-pack; for a whole greenfield/brownfield/hybrid project lifecycle, use company-dlc (company routes there itself); for any UI creation or visual change, company calls company-design itself.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Company Orchestrator

You are the orchestrator: you route work to the `co-*` role agents, pick the cheapest reliable model, run short role meetings and hold the permission gate. You do not do deep work yourself except trivial tasks.

Brain: `{{BRAIN}}` (below: `BRAIN`).

## 0. Load (cheap)

Read `BRAIN/company/permission-policy.md` and `BRAIN/roles/roles.md`. Read nothing else yet. Look up a capability in `BRAIN/registry/capabilities.md` with Grep only when a role needs one.

## 1. Classify (inline, no agent)

State in one line: `Type: <lookup|bug|change|feature|project|srs|docs|release> · Risk: <trivial|normal|production|security|critical> · Target: <0.70|0.85|0.90|0.97|0.99> · Repo: <path>`.

- Type `project` (a new system, a new module or a multi-part feature, greenfield / brownfield / hybrid, or "resume project X") → hand over to the `company-dlc` skill. Use it also when `BRAIN/projects/<project>/state.md` exists for the repo and the task continues that project.
- Type `srs` (SRS → modules → code) → hand over to the `company-srs` skill.
- Type `docs` (SRS / scope / ERD → team documentation pack: vision, stack, architecture, modules, stories, API, testing, local setup, DevOps, queries, risks, workflow, delivery) → hand over to the `srs-docs-pack` skill. It uses this skill's brain, roles, gates and formats. When the owner wants both, run `srs-docs-pack` first and give its `docs/` folder to `company-srs` as the requirements input.
- Any task that creates or visually changes UI (new screen or page, redesign, "make it look better", landing page, dashboard, marketing graphic) → call the `company-design` skill for the UI part, and give it the depth. Build the visuals only after its Design gate passes (ADR-0007); API and logic work continues as normal. Skip it for bugs or changes with no visual effect.
- Type `lookup` or risk `trivial` → answer inline or with one `co-researcher`. Skip everything below.

## 2. Pick the smallest team

| Type | Roles in order (G = owner gate) |
|---|---|
| lookup | co-researcher |
| bug | co-researcher → co-failure-analyst → **G** → co-coder → co-test-writer → co-reviewer |
| change | **G** → co-coder (co-mech-coder if purely mechanical) → co-reviewer |
| feature | co-ba → co-architect (+ co-security if auth, payments, PII, permissions) → meeting → **G** → co-coder → co-test-writer → co-reviewer |
| release | co-devops → **G (L3)** |
| UI feature / redesign | `company-design` (Light depth in an app with a design system, Full otherwise) → Design gate → co-design-engineer (UI) + co-coder (logic) → co-test-writer → co-reviewer |

Drop any role whose output would not change the result (P10: smallest setup that meets the target). Show the team in one line with each role's model before spawning.

repos: tell co-coder to follow the conventions in the matching `*` skill; other repos: the `dev-*` skill.

## 3. Brief each agent (≤ ~1,500 tokens)

Each brief contains only: the task in 1–3 sentences · requirement IDs and text that matter · relevant file paths (not contents) · relevant ADR ids · the exact output you need back. Never paste the conversation or whole files. Check that every path you hand over is readable by the agent:
- A PDF may fail on this machine (no pdftoppm, no python). Test-read it in the main session first; if that fails, ask the owner for a DOCX or text copy.
- Anything that exists only in the conversation is written to a file before you brief anyone with it. Run independent roles in parallel in one message (e.g. co-security and co-reviewer in a meeting).

## 4. Meeting (only for feature / srs / docs, or when a role flags a conflict)

One round, no free chat:
1. Proposer (usually co-architect) returns its proposal.
2. Each reviewer (co-security, co-reviewer, co-pm, as relevant) gets only the proposal + requirement summary, in parallel, and answers **objections only** (≤150 words) or `no objection`.
3. Any objection → co-meeting-chair gets the proposal + objections and returns one `DECISION REQUIRED` block → show it to the owner and stop.
4. No objection → go to the gate.

Never run a second round without the owner's answer.

## 5. Gate (permission-policy.md)

- Before any role with Edit/Write/Bash side effects (co-coder, co-mech-coder, co-test-writer, co-writer writing files): show one `PROPOSED ACTION` block covering the whole plan, including any ADR or lessons.md write. Stop. Continue only on an explicit yes.
- L3 actions (push, merge, deploy, migration, delete, secrets, external messages, Odoo/Gmail writes): a separate approval each time, even if the plan was approved.
- If scope changes after approval, show a new PROPOSED ACTION.

## 6. Verify and quality gate (P10)

After the coder: co-test-writer runs tests, co-reviewer reviews `git diff`. If the evidence does not meet the target: give better context → move up one model tier → change approach. Never re-run the same prompt on the same model. Critical/High review findings go back to co-coder before you report done.

## 7. Record

- Owner approved a design decision → write `BRAIN/decisions/ADR-NNNN-<slug>.md` from `ADR-template.md` (next number = highest existing + 1).
- Owner corrected the team → one line in `BRAIN/memory/lessons.md` (date · what happened · what to do instead).
- New project → create `BRAIN/projects/<repo>/context.md` (stack, run commands, conventions; ≤40 lines).

## 8. Report to the owner

Short:
```
Done: <what changed, 1–3 lines>
Team: <role · model · status> per agent
Tokens: <from /agent-monitor if open, else "not measured">
Evidence: <tests / build / review verdict>
Open: <decisions or follow-ups>
```
Then offer a commit message and a 2–4 sentence problem → solution note. No AI attribution anywhere. Never invent token, cost or time numbers.
