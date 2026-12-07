---
name: company-srs
description: Use when the user gives an SRS, BRD, PRD, spec or requirements document (file, pasted text or PDF) and wants it analysed, corrected and turned into modules and working code by the AI company roles - "/company-srs", "SRS se modules banao", "build this from the SRS", "check this SRS". Not for a single feature request (use company).
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# SRS → Modules Pipeline

Runs on top of the `company` skill: same brain, roles, briefs, meeting and gate rules. Load `company` first if it is not loaded. For an existing repo (brownfield), or when the owner wants the whole lifecycle with Units of Work and traceability, use `company-dlc`; it runs Stages 1–3 of this skill as part of its Inception. `BRAIN` = `{{BRAIN}}`.

Output folder: `BRAIN/projects/<project>/` (ask the project name once if it is not obvious).

## Stage 1: Read and analyse (L0/L1, no gate)

1. If the SRS is a PDF/DOCX, extract the text once (pdf / docx skill) to `BRAIN/projects/<project>/srs.md`.
   - Test-read it in the main session first: subagents on this machine cannot render PDFs (no pdftoppm, no python). If extraction fails, ask the owner for a DOCX or text copy.
   - Any source that exists only in the conversation (pasted scope, an ERD drafted in chat) is written to a file under the project folder before anyone is briefed with it.
   - Large SRS (>15 pages): split it by section and give each co-ba run one section, in parallel.
   - A reviewer stopped by a rate limit is resumed with SendMessage, not respawned.
2. Run **co-pm** (goals, scope, priorities) and **co-ba** (numbered requirements R1…, ambiguities, contradictions, missing NFRs) in parallel. Both get the SRS path, not its contents in the brief.
3. Merge into `BRAIN/projects/<project>/requirements.md`:
   - Requirements table: `id · text · AC (1–3 testable acceptance criteria) · priority · source section · status (ok / unclear / conflict / missing)`
   - Issues list: every ambiguity, contradiction and missing NFR, each with a proposed correction.

## Stage 2: Correct the SRS with the owner (gate 1)

Show the owner only the issues list, grouped, each as a `DECISION REQUIRED` block with options (A/B/C) and a recommended fix. Do not silently fix anything. Stop.

Record each answer: update the requirement row to `ok`, add the decision as an ADR when it is a design choice.

## Stage 3: Design modules (L1)

1. **co-architect** (strong) gets requirements.md + repo path (if code exists) and returns: modules (name, purpose, requirement ids covered, interface, depends on), data model, build order, and per-module tasks with role + model.
2. **Meeting**: co-security, co-reviewer and co-pm review the design in parallel (objections only). Conflicts → co-meeting-chair → DECISION REQUIRED → owner.
3. Write `BRAIN/projects/<project>/modules.md` and `architecture.md` (the data model / ERD goes in that file before the meeting, so reviewers get a path). Coverage check, literal per ID (ranges like "R1–R12" hide a missing one):
   `node ~/.claude/skills/company-dlc/scripts/trace-check.js <project>/requirements.md <project>/modules.md`
   FAIL → fix modules.md or ask the owner before going to Stage 4.

## Stage 4: Build plan (gate 2)

Show one PROPOSED ACTION: modules in build order, files/folders to create or change, dependencies to add, models per task, estimated effort labelled "Estimated". Stop until the owner approves. The owner may approve some modules only.

## Stage 5: Build module by module (L2)

For each approved module, in order:
1. co-coder (standard, low) implements; co-mech-coder (cheap) for scaffolding / boilerplate.
2. co-test-writer (cheap) writes tests from the module's requirement ids and runs them.
3. Fail → co-failure-analyst (standard) → co-coder fixes. Same failure twice → escalate one model tier (P10). Third time → stop and report to the owner.
4. co-reviewer (+ co-security if the module touches auth, payments, PII) reviews the diff. Critical/High → back to co-coder.
5. Mark the module done in modules.md with test evidence. Short status line to the owner, then the next module. No commit or push without an L3 approval.

## Stage 6: Close

Report: modules done / pending, requirement coverage (`R-id → module → test`), open decisions, real token numbers if /agent-monitor is open. Add lessons to `BRAIN/memory/lessons.md` (only what the owner corrected). Offer commit messages per module.
