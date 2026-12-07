# Greenfield: build from zero

Design first, then build. Nothing is implemented before the Planning gate.

## Inception

0. **Intent brief (M and L).** co-pm writes `P/intent.md` from the owner's words or the SRS:
   - problem, business objectives, and success metrics with numbers or "Estimated"
   - users / roles and stakeholders
   - constraints: deadline, budget, stack, compliance
   - in scope and **out of scope**
   - assumptions, each labelled.

   Unclear items go into the first question round. Every later step reads intent.md, not the raw conversation.
1. **Requirements.**
   - SRS / BRD / PRD given → run `company-srs` Stages 1–2 with its output folder set to `P`. They write requirements.md, the issues list and the corrections from the owner.
   - Only an intent or a few lines → co-ba works from intent.md.

   co-ba returns `requirements.md` in the table format `id · text · AC · priority · source · status`.
   - For M and L, write user-facing requirements as stories: "As a <role> I want <x> so that <y>".
   - `AC` holds 1–3 testable acceptance criteria, `;`-separated, in Given / When / Then style or as a plain check.
2. **Classify every requirement.** Status is one of: `ok · missing · ambiguous · conflict · incorrect · duplicate · incomplete (no acceptance criteria) · risky (security / data integrity)`. Anything that is not `ok` becomes a question in the next round. Run `node S/trace-check.js P/requirements.md --ac` before the Requirements gate.
3. **Question rounds** (SKILL.md rule 8). Group the questions by topic. Each one carries the requirement ID, the question and a recommended answer. Example for "users can reset their password": single-use link? (yes) · expiry? (30 min) · revoke other sessions? (yes) · who may request it? (any registered email; the response does not reveal whether the account exists).
4. **Mob Elaboration**, one round (company §4). co-ba's draft goes to these reviewers in parallel; each returns objections only:
   - **co-architect**: feasibility and technical conflicts.
   - **co-security**: auth, PII, data integrity.
   - **co-pm**: scope against intent.md.
   - **co-reviewer** as the QA view: is each AC testable, and which edge cases and negative paths are missing? Its brief says "review requirements, not a diff".
   - **co-ux**, only when there is a UI: journeys, screen list, UI states, UX gaps.

   Any objection → co-meeting-chair → `DECISION REQUIRED` to the owner. Then the **Requirements gate**.

## Architecture (L; for M, one short section in requirements.md)

co-architect (strong) gets requirements.md and returns the following, written to `P/architecture.md` **before** anyone reviews it:
- Style: monolith first. Use services only when a requirement forces it, and cite that requirement.
- Stack: the owner's preference, or else a stack already used in `BRAIN/projects/*/profile.md`. A new stack needs an ADR.
- Modules: name · purpose · requirement IDs · interface · depends on.
- Data model: entities, relations, key indexes, and a numbered gap list.
- API contracts: method · path · request · response · auth. List them; no full spec yet.
- Auth and permissions: roles, and who can do what.
- Integrations: each external system, with direction, protocol, auth, and what happens when it is down.
- Infrastructure and deployment: environments, hosting, DB, storage, secrets handling, CI/CD outline.
- UI (when there is one): the screens and journeys from co-ux, mapped to modules.
- NFRs with numbers: performance, availability, data retention.
- Test strategy and coding standards (link `BRAIN/company/engineering-standards.md`).

Meeting: co-security, co-reviewer and co-pm review in parallel, objections only. Each major decision gets one ADR in `BRAIN/decisions/`. Then the **Architecture gate**.

## Risks (M and L)

`P/risks.md` has one row per risk: `id · risk · likelihood · impact · mitigation · owner`. It takes the `risky` requirements, the integration failure modes, every irreversible migration, and anything a reviewer flagged that the owner did not resolve. The Planning gate shows the High risks.

## First UOW

`UOW-000 scaffold`: repo init, folder structure, lint, test runner, an empty CI pipeline and `.env.example`. Done by co-mech-coder (cheap). Every later UOW depends on it.

## Greenfield rules

- Use the smallest architecture that meets the NFRs. Add nothing for "future scale" without a requirement behind it.
- Every module lists the requirement IDs it covers. Run `node S/trace-check.js P/requirements.md P/architecture.md` before the Architecture gate.
- Write the run, test and build commands into `profile.md` as soon as UOW-000 creates them.
