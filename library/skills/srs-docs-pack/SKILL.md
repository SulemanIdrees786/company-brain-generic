---
name: srs-docs-pack
description: Use when the user gives an SRS, scope list, BRD or ERD for a new project and wants the full team documentation pack before coding - vision, stack, architecture, code structure, data model, modules, user stories, API, testing and unit tests, local setup, DevOps plan, open queries with solutions, risks, team workflow and delivery plan as separate .md files ("docs pack banao", "make md files for the team", "plan everything like a real team", "/srs-docs-pack"). Not for building code (company-srs) or a single feature (company).
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# SRS → Team Documentation Pack

Turns a project's requirement sources into a reviewed documentation pack in `<project>/docs/`. The pack is what the team builds from. It belongs to the `company` family: same brain, roles, permission levels and `DECISION REQUIRED` format (load `company` first if it is not loaded). This skill stops at documentation. Building code is `company-srs` Stage 5.

`BRAIN` = `{{BRAIN}}`.

## Stage 0 · Inputs (no gate)

1. **Collect the sources and pick the build list.** The build list is the authoritative scope document (for example "Scope Requirements Variant 3"). Background sources are things like the full SRS or an ERD. When two sources disagree, the build list wins, and the disagreement becomes a query.
2. **Make every source readable by sub-agents.** `co-*` agents cannot read PDFs on this machine. If a source is a PDF or DOCX, use the `.md` copy when one exists, otherwise extract the text once (pdf / docx skill). An ERD that exists only in the conversation is first written into `docs/06-data-model.md` (Stage 1), so reviewers can read it.
3. **Output folder.** The default is `<project>/docs/`. Ask only if there is no project folder.
4. **Older plan files** in the project are superseded by the pack. Say so in the report, and ask before deleting or moving them.

## Stage 1 · Write the base docs (L1)

Write these yourself, from the sources, using [references/doc-templates.md](references/doc-templates.md):

- **`06-data-model.md` first.** Reviewers need it. Record the ERD as it is, then a numbered gap list (G1…), each with a recommended fix.
- Then `01-vision`, `03-tech-stack`, `05-code-structure`, `11-local-development` and `15-team-and-workflow`, which do not depend on the reviews.

Rules:
- Never invent versions, durations, effort or numbers.
- Stack versions come from the SRS and are marked "confirm at M00".
- Platform behaviour you have not tested is marked **verify**.

## Stage 2 · Team review (L0/L1, parallel)

Spawn three read-only reviewers **in one message**. Use the briefs in [references/review-briefs.md](references/review-briefs.md), filling in only the paths and the project facts:

| Role | Model (from agent definition) | Returns |
|---|---|---|
| co-ba | standard | Traceability build-list → SRS, SRS items missing from the build list, issues Q-20… with options |
| co-security | standard | Objections with severity and fix, must-build-now list, 40–60 security test cases, future risks |
| co-architect | strong | Objections with fix, shared-service interfaces, unit-test plan per module, future issues, ordered DevOps steps |

State the team and models in one line before spawning. While they run, keep writing the Stage 1 docs. Never write a doc whose content depends on a pending reviewer.

**A reviewer stops on a rate limit or API error:** resume it with `SendMessage` to its agent ID once the limit resets. Do not start a new agent; its work so far is saved.

## Stage 3 · Merge findings into decisions (L1)

Every reviewer finding becomes exactly one of:
- **Decision `D-n`** in `02-scope-and-decisions.md`, when the team can decide (technical). Write the recommended option as the decision.
- **Query `Q-n`** in `13-queries-and-solutions.md`, when an owner must decide (PO, Compliance, InfoSec). Give options A/B/C and a recommended answer, which the team builds with until the owner answers.
- **Risk `R-n`** in `14-risks-and-future-issues.md`, when it is a future concern, with likelihood, impact and mitigation.

Then apply each decision everywhere it lands (stack, architecture, code structure, data model, modules, API). Grep for the old wording, and do not leave two docs disagreeing. Security findings also go, condensed, into `18-security-review.md`.

## Stage 4 · Write the remaining docs (L1)

Write `02`, `04`, `07`, `08`, `09`, `10`, `12`, `13`, `14`, `16`, `17` (only if AI-DLC is installed in the project), `18` and `00-README` from [references/doc-templates.md](references/doc-templates.md).

- `07-modules` assigns every build-list ID to exactly one module.
- `08-user-stories` keeps the SRS stories, and adds Gherkin stories for build-list IDs that no SRS story tests.
- `10-testing-strategy` includes the unit tests per module and the security cases.

## Stage 5 · Verify (no gate)

Run:
```bash
bash "~/.claude/skills/srs-docs-pack/scripts/check-pack.sh" "<project>/docs" "<PREFIX:COUNT> ..."
```
The second argument lists the build list's ID prefixes and counts, for example `"SU:10 AU:8 REG:12"`. The script fails on a broken link between docs, or on any build-list ID missing from `07-modules.md`.

Fix every failure before reporting. A range such as "REG-01 to REG-12" does not count; the literal ID must appear in its module.

## Stage 6 · Report

Start with one line naming the audience (for example "Written for: the <project> team"). Then:
```
Done: <n> files in docs/; entry point docs/00-README.md
Reviews: <role · model · status> per reviewer; what each changed (decision numbers)
Checked: <check-pack result>
Open: queries that block the first phase; decisions that depart from the SRS; superseded files to delete (ask)
```
Offer to record approved architecture decisions as ADRs in `BRAIN/decisions/`. Give no token, cost or time numbers you did not measure.
