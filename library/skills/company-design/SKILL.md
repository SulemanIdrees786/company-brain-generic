---
name: company-design
description: Use when any company or company-dlc work creates or visually changes UI - a new screen, page, module, dashboard, landing page or marketing graphic, or "redesign", "make it look premium", "UI/UX", "design karo", "figma/canva jaisa design". Runs the AI design studio - brief, design discussion, 2-3 real HTML concept previews, critic review, owner approval, design system, high-fidelity build, visual QA. company and company-dlc call it themselves when the work touches UI. Not for logic-only or API-only changes with no visual effect.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:node"
---

# Company Design Studio

Runs on the `company` skill: same brain, `PROPOSED ACTION` / `DECISION REQUIRED` formats, permission levels and report. Load `company` first if it is not loaded.
`BRAIN` = `{{BRAIN}}` · `D` = `BRAIN/projects/<project>/design/` (copy `BRAIN/projects/_template/design/` there on first use) · quality bar = `BRAIN/design/quality-bar.md`.
No Figma, Canva or other design connector is used. Concepts and previews are built as HTML, shown in a browser, and the owner gives feedback on them.

## When it is called

`company` and `company-dlc` call this skill themselves when the work creates or visually changes UI. The caller names the depth; if it does not, pick it here.

| Depth | When | Phases run |
|---|---|---|
| Full | New product, new module, landing page, or a redesign | 1–8 |
| Light | New or changed screens inside an app that already has an approved design system | 1 (short), 3 (one concept), 4, 5, 7, 8; reuse the system |
| None | Bug, logic, API or data change with no visual effect | not called; log `skipped: no visual change` |

Write the depth to `D/design-decisions.md`.

## Rules

1. **Gate before code.** No frontend code until the Design gate (phase 5) passes. The owner may authorize code without it; log that in `D/approval-history.md` with the owner's word (ADR-0007).
2. **Real previews.** Concepts are rendered HTML with real content, never descriptions alone, lorem ipsum or grey boxes.
3. **Scoped feedback.** Feedback names a component or area. Change that part only, keep the rest, and record the change in `D/design-decisions.md`. Regenerate everything only when the owner asks for it.
4. **Approve once, then proceed.** The owner approves the concept and the design system once. Later modules reuse the system and need no new gate. A major change (new direction, new navigation model, token change) gets a new gate.
5. **Use a script or browser before a model.** Contrast ratios are computed, screenshots come from a browser tool. Visual QA with no browser tool available is reported as "not done", never as passed.
6. **Reuse before new.** Order: the project's existing tokens and components, a system in `BRAIN/design/systems/`, then new. Products must not all look identical: the Creative Director picks a direction per product.
7. **Files and approvals** follow the `company` gate: one `PROPOSED ACTION` covers the preview and build files for the stage. L3 actions need their own approval.

## Phases

1. **Product understanding.** co-ux (standard) reads the SRS, stories, personas and modules and writes `D/design-brief.md`: audience, scope with REQ ids, screens and states, constraints, open questions. Questions: at most 10, each with a default.
2. **Design discussion.** co-creative-director (strong) states the personality and direction options in plain words and asks only what changes the result: style, layout and navigation, palette and type, dashboard and page structure. Owner answers or says "defaults ok". Record in `D/design-decisions.md`.
3. **Creative concepts.** co-creative-director proposes 2–3 truly different concepts (Full) or one (Light). co-ui-designer (standard) specifies the key screens for each: layout, components, state visuals. co-design-engineer (cheap, standard for complex layouts) renders each concept as a self-contained HTML preview in `D/previews/<concept>/`, and the orchestrator takes a screenshot of each when a browser tool is available. Both the interactive HTML and the static screenshots are shown to the owner.
4. **Design review.** In parallel, co-creative-director, co-design-critic and co-a11y each review the concepts against the quality bar and return findings. Fix what they raise (co-ui-designer and co-design-engineer, one round). Any disagreement between roles goes to co-meeting-chair and becomes one `DECISION REQUIRED`.
5. **Human approval (Design gate).** Show the owner each concept as a link to its HTML preview and its screenshots, the review findings, and the recommendation. The owner can approve, request revisions to one component, combine concepts, or reject. Loop phases 3–4 for the named part only. Log each decision in `D/approval-history.md` with a version number.
6. **Design system.** After approval, co-design-system (standard) writes `D/design-tokens.json` and `D/component-specs.md` (variants, states, responsive rules), and co-motion (standard) writes the interaction spec into the same file. The owner approves the design system once (the same gate message may cover phase 5 and 6 when the owner agrees). Offer to keep it company-wide: a copy in `BRAIN/design/systems/<name>/`.
7. **High-fidelity implementation.** co-design-engineer (standard) builds pages and components from the approved spec, using the tokens and the project's framework, and writes `D/pages/<page>.md` notes for each page. co-coder handles API and logic, never the visuals. Build UOWs are planned in `company-dlc`'s UOW stage.
8. **Visual QA.** Capture screenshots of each built screen at mobile, tablet and desktop widths. co-design-critic compares them with the approved previews, and co-a11y checks the built code. Findings go back to co-design-engineer. Repeat until both return pass, at most 3 rounds; after that, show the owner the remaining differences. Tool order: `integrated-browser-mcp` (browser_screenshot), then Playwright if connected. If neither is available, say "visual QA not done" and stop short of claiming pass.

## Models (cheapest reliable, P10)

| Work | Who · model |
|---|---|
| Brief, journeys, screens | co-ux · standard |
| Direction, concepts, final design authority | co-creative-director · strong |
| Screen specs | co-ui-designer · standard |
| Previews, build | co-design-engineer · standard (cheap for simple previews) |
| Critique, visual QA | co-design-critic · standard |
| Accessibility | co-a11y · standard |
| Tokens, component specs | co-design-system · standard |
| Interaction and motion | co-motion · standard |
| Role conflict | co-meeting-chair · strong |

## Files in `D`

`design-brief.md` · `design-decisions.md` · `design-tokens.json` · `component-specs.md` · `pages/` · `previews/` · `approval-history.md`. A resumed run reads `approval-history.md` first and continues from the last logged gate.

## Return to the caller

Report in one block: depth · phase reached · gate status and version · files in `D` · open findings. `company-dlc` records the gate in `state.md`; `company` includes it in its report.
