# Doc templates

One section per file in `docs/`. Each lists the **required sections**, what goes in each, and where the content comes from.

Write prose for the team, not for the reviewer: plain sentences, tables where items share fields, and no filler. Use IDs everywhere (build-list IDs, D-n, Q-n, R-n, G-n, US-n, M-n).

## 00-README.md
- Header: project, build list, background sources, status and date.
- "Read in this order" table: # · file link · what it answers · main reader.
- "Things to know before writing code": the 3–5 rules that change how every module is built (usually the Critical security decisions).
- "Next actions": owners answer the queries, the backend lead runs the M00 spike, leads assign names.

## 01-vision.md
- What we are building (2–3 sentences, plus the design baseline and build list).
- Who uses it: a roles table (role · main job).
- The portals or apps.
- Goals and measures (copy the SRS objectives with their IDs).
- Principles for the team: build list is the contract; features first, DevOps last; security rules in every ticket.
- Out of scope.

## 02-scope-and-decisions.md
1. **Decisions** table `D-n · topic (source note or finding ID) · decision`. Include every "we can decide" or "optional" note in the build list, and every reviewer finding the team can decide. Mark owner-dependent ones **(PO)**, **(InfoSec)** and so on.
2. **Build now vs later:** build-now list; later (DevOps phase) list.
3. **Do not build:** the build list's exclusions, plus things dropped by decisions.
4. **Open items:** item · owner · needed before.

## 03-tech-stack.md
- Tables per layer (front end, back end, data, tooling): item · choice · **when** (Now / DevOps phase) · notes.
- A banner saying the SRS versions were not checked and must be confirmed at M00.
- Browsers and devices.

## 04-architecture.md
- A Mermaid overview, plus a text version of it.
- The request pipeline as numbered steps: headers/CORS → correlation ID → session → CSRF → rate limit → policies → controller validation → tenancy → serializer.
- The shared-service TypeScript interfaces (from co-architect).
- A key-designs table: tenancy, auth, encryption, files, versions/immutability, uniqueness, jobs, bulk import, history, front-end shared libraries, forms.
- Codebase rules.

## 05-code-structure.md
- The repo tree (apps, libs/shared/*, libs/feature/*, tools, docs).
- Library dependency rules (feature never imports feature; shared domain libraries for cross-feature components).
- Front-end feature library layout; back-end layout (content types, components, extensions, core plugin services/middlewares/policies/cron, migrations, tests).
- Naming table: branch, commit, route, error code, enum, test name.
- Configuration rules: env for secrets; a settings record for business values.

## 06-data-model.md
- Inventory table (kinds and counts).
- Entities by domain: field lists with req / uniq / priv / relations.
- Integrity rules the code must enforce.
- **Gaps G-n** between the ERD, the SRS and the plan, each with a recommended fix. Write this file before the reviews.

## 07-modules.md
- Overview table: module · build-list IDs · screens · depends on · suggested owner. Add a coverage line saying every ID is assigned once.
- Per module: covers · screens · backend (endpoint table: method/path · purpose) · frontend · key rules · **done when**.
- **M00** includes a spike that proves risky platform assumptions before Phase 1.
- The last module is DevOps and hardening.

## 08-user-stories.md
- Index: US · story · module · build-list IDs · source (SRS / New).
- SRS stories are referenced, and their Gherkin is used verbatim.
- New stories US-(n+1)… in Gherkin for every build-list ID no SRS story tests, and for decisions that change behaviour.
- Any SRS scenario changed by a decision is rewritten here and marked.

## 09-api-contracts.md
- Conventions: base path, auth (cookie + CSRF), paging, filters, dates, masked fields, an error table (status · when · code), and a neutral-error rule.
- Routes per module.
- Key enums.
- Note that core and auto routes are off.

## 10-testing-strategy.md
1. Test pyramid table (level · tool · runs against · owner · when); methodology; coverage target.
2. Unit tests per module (from co-architect): concrete cases with expected results.
3. Integration tests (platform + real DB).
4. E2E: one spec per story, plus email checks, clock control and accessibility.
5. Security test cases (from co-security), numbered.
6. Definition of done checklist.

## 11-local-development.md
- Machine prerequisites.
- Docker services table.
- First-run commands. Mark them as targets M00 must build.
- Env keys table with local values: test keys only, no real secrets.
- Test data: synthetic only, plus fixtures.
- Daily commands.
- The shared dev server before the DevOps phase.

## 12-devops-plan.md
- What exists before the DevOps phase.
- Ordered steps table: step · work · **exit criteria**. Hosting decision → IaC → containers → CI/CD → storage swap → scanning → email swap → jobs → hardening → observability → backup/DR → retention → perf/security tests → go-live.
- Environments table.
- Deployment and rollback (expand → migrate → contract, health checks, smoke test).

## 13-queries-and-solutions.md
- The rule line: build with the recommended answer until the owner answers; write the answer and its date.
- SRS open questions carried over: ID · question · working answer · owner · answer.
- New queries Q-20…: topic · problem · options · recommended (applied) · owner · answer.
- SRS items with no build-list ID: item · status in plan · action.
- Exact UI messages from the SRS stories (verbatim).
- Traceability table: build-list ID → SRS FR → SRS story → difference.

## 14-risks-and-future-issues.md
- Delivery risks: R · risk · L · I · mitigation · owner.
- Technical and security risks.
- Performance notes against the NFRs.
- Maintainability rules.
- Ideas for later releases.

## 15-team-and-workflow.md
- Roles table (replace with names): role · owns · also.
- Ceremonies, including a contract review before each module.
- Ticket template.
- Branching and review rules.
- Change control.
- Communication.

## 16-delivery-plan.md
- Phases table: phase · modules · **exit gate**. No durations; the team estimates per sprint.
- Parallel lanes per phase (backend / frontend / QA).
- Critical path.
- Gates that need people outside the team.

## 17-ai-dlc-workflow.md (only if AI-DLC is installed)
- Phase mapping: AI-DLC phase → docs and phases.
- Each module is one unit of work.
- How the team runs it.
- Known blockers on the machine.
- The docs pack wins when it conflicts with an AI-DLC output.

## 18-security-review.md
- The scope reviewed, and the **verify** note.
- Verdict.
- Findings by severity: # · finding · fix · applied in (decision).
- Decisions required.
- Must build now.
- Pointers to the test cases (10 §5) and risks (14).
