---
name: company-dlc
description: Use when the user wants a whole project or a multi-part piece of work taken through the full AI-DLC lifecycle by the company roles - a new system from scratch (greenfield), a new module or large feature in an existing repo (brownfield), or a mix (hybrid) - "/company-dlc", "AI-DLC", "greenfield", "brownfield", "new project start karo", "is repo mein naya module", "resume project X". Ideation → Discovery → Inception → Units of Work → Construction → Operations with owner gates and requirement-to-test traceability. Not for one small change or bug (use company) or only a team docs pack (use srs-docs-pack).
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:node; binary:git"
---

# Company AI-DLC

Runs on the `company` skill: same brain, roles, briefs, meeting, `PROPOSED ACTION` / `DECISION REQUIRED` formats and report. Load `company` first if it is not loaded.
`BRAIN` = `{{BRAIN}}` · `P` = `BRAIN/projects/<project>/` · `S` = `~/.claude/skills/company-dlc/scripts`.

## Rules that apply on every run

1. **Resume first.** If `P/state.md` exists, read only that file and continue from its `next:` line. Never redo a stage it marks done.
2. **Depth scales with size.** Pick S / M / L (table below) and run only that depth's stages. A stage whose output would not change the result is skipped and logged in state.md as `skipped: <reason>`.
3. **Understand before changing.** For a brownfield repo, no code is edited before the system map and the impact analysis for the affected area exist.
4. **No requirement disappears.** Every requirement has an ID and a row in `P/trace.md`. Run `node S/trace-check.js` before the Planning gate and before Close. A FAIL blocks the gate.
5. **Use a script before a model.** Repo facts come from `node S/scan-repo.js`, diffs from git, and coverage from trace-check. Models are used only for judgement.
6. **Every brief points at a readable file.** Before you brief a subagent with a path, check that it can open it. A PDF on this machine may fail (no pdftoppm, no python), so test-read it in the main session first; if that fails, ask the owner for a DOCX or text copy. Anything that exists only in the conversation is written to a file under `P/` before it is briefed.
7. **Approvals are scoped.** Each owner approval covers the gate and the UOW IDs it names, and nothing else. Log it in `state.md` with the date, the gate, the scope and the owner's word. L3 actions still need their own approval every time.
8. **Questions come in batches with defaults.** Ask at most 10 questions per round, each with a recommended answer, so the owner can reply "defaults ok" or change only some of them.

## Depth

| Depth | When | Stages run | Owner gates |
|---|---|---|---|
| S | 1 UOW, ≤ ~5 files, no schema / auth / dependency change | Ideation (short) → Discovery (cached) → impact note → UOW → build → test → review | Ideation + Plan |
| M | 2–6 UOWs or one new module | Ideation → + requirements.md (co-ba), uow.md, trace.md | Ideation, then Requirements + Plan (one combined message) |
| L | New system, SRS, > 6 UOWs, or schema / auth / integration changes | Ideation → Full Inception (company-srs Stages 1–3), architecture meeting, ADRs | Ideation, Requirements, Architecture, Plan, Release |

When the work has a UI, add the Design gate (from `company-design`) after Ideation and before Planning.

A UOW that touches the schema, auth/RBAC, dependencies or deletes anything is flagged L3, whatever the depth.

## Flow

0. **Ideation.** Follow `references/ideation.md`. Write `ideas.md`, then the Ideation gate: the owner picks the direction. It runs at every depth; it is skipped only if the owner names the exact solution and says so, logged in state.md.
1. **Discovery.**
   - New project: copy `BRAIN/projects/_template/` to `P`. Ask the project name once if it is not obvious.
   - Classify each repo, and each component inside it, as greenfield, brownfield or hybrid. `node S/scan-repo.js <repo>` gives a mode hint.
   - Write the mode, depth and repos to `profile.md` and `state.md`, and show them to the owner in one line. The owner may correct them; no approval is needed.
   - Load the mode file(s) listed below.
2. **Inception.** Follow the mode file. The chosen option from `ideas.md` seeds `intent.md`.
   - Output for M and L: `intent.md`, plus `requirements.md` with an AC column (user stories) and `risks.md`.
   - When there is a UI (any depth): call `company-design` (phases 1–5, plus 6 for the design system). It writes `design/` under `P`. The screens it lists are trace-checked against REQ IDs. No frontend code starts before its Design gate passes, unless the owner explicitly authorizes it (logged in `state.md`).
   - L also gets `architecture.md` and ADRs.
   - S writes only a one-line intent and the AC, in its UOW file.
3. **Units of Work.** Follow `references/uow.md`. Write `uow.md` and `trace.md`, run trace-check, then the Planning gate.
4. **Construction.** Take each approved UOW through the loop in `references/uow.md`. UI UOWs use `company-design` phases 7–8: co-design-engineer builds the visuals from the approved design, then visual QA runs. co-coder handles logic and API only. A new UOW in an app whose design system is already approved needs no new Design gate unless the change is major.
5. **Operations.** Only when the owner wants a release: follow the Release section of `references/gates.md`. For UI products, co-a11y and co-design-critic recheck the live screens for consistency and accessibility.
6. **Close.**
   - Report in the `company` §8 format, plus the trace-check result line and the UOWs done / pending / blocked.
   - Add owner corrections to `BRAIN/memory/lessons.md`.
   - Set `phase: closed` in state.md, or `phase: operations` if the system is live.

Update `state.md` after every stage: `phase`, `done`, `next`, `blocked`. It is the only file a resumed session reads first.

## Models (cheapest reliable, P10)

| Work | Who · model |
|---|---|
| Repo scan, coverage, diffs | scripts / git (no model) |
| Area research in a brownfield repo | co-researcher · cheap |
| Ideation: framing, options, recommendation | co-pm · standard; prior-art lookup co-researcher · cheap; user angle co-ux · standard (UI only) |
| Intent brief, requirements, questions, scope | co-pm + co-ba · standard |
| Any UI work: brief, concepts, review, design system, build, visual QA | `company-design` skill: its own models table applies |
| Mob Elaboration views | co-architect, co-security, co-pm, co-reviewer (QA view) · standard/strong; co-ux · standard when there is a UI |
| Architecture (L only), hard impact analysis | co-architect · strong |
| Impact note (S) | orchestrator inline |
| Implementation | co-coder · standard; co-mech-coder · cheap for scaffolding and boilerplate |
| Tests | co-test-writer · cheap |
| Failure analysis | co-failure-analyst · standard (strong after two failed fixes) |
| Review | co-reviewer · standard (a different model from the coder when possible); + co-security for auth, PII or payments |
| Release proposal | co-devops · cheap for config, standard for pipeline design |

## References: load each one when its trigger fires

- `references/ideation.md`: at the start of every run, before Discovery.
- `company-design` skill: whenever the work creates or visually changes UI; load it at Inception and again at Construction for UI UOWs.
- `references/greenfield.md`: at Discovery, when any repo or component is greenfield.
- `references/brownfield.md`: at Discovery, when any repo or component is brownfield or hybrid; read it again before every impact analysis.
- `references/uow.md`: before writing UOWs, and at the start of Construction.
- `references/gates.md`: before showing any owner gate, and before Operations.
