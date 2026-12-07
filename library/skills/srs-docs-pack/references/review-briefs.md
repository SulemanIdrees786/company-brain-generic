# Reviewer briefs

Fill in the `<…>` placeholders only. Each brief points to files by path and never pastes their contents. Every reviewer is read-only and returns text.

## co-ba
```
Task: requirements analysis for <project> before the team starts building. Read-only; return text only.

Sources (all Markdown):
- Build list (authoritative; bracketed notes are team notes): <path> — ID prefixes <PREFIXES> (<N> IDs).
- Full SRS: <path> — read the roles/status sections, functional requirements, user stories, NFRs and open questions.
- Data model and gaps: <project>/docs/06-data-model.md
- Current decisions (if any): <project>/docs/02-scope-and-decisions.md or <plan file>

Return exactly:
1. TRACEABILITY: build-list ID | SRS FR id(s) | SRS story id(s) | difference in substance. Cover every ID (1:1 ranges allowed).
2. SRS ITEMS NOT IN THE BUILD LIST: id, one line, and whether the plan covers, defers or misses it.
3. ISSUES: every contradiction, ambiguity or missing rule across the sources (status names, state transitions, uniqueness, drafts, resend rules, working days, enums, boundaries, retention). For each: Q-number (start at Q-20), sources with IDs, the problem in 1–2 sentences, options A/B(/C), recommended option with a one-line reason, owner.
Cite IDs. Do not invent requirements. Max ~2,500 words.
```

## co-security
```
Task: security review of a build plan before coding starts. Read-only; return text only.

Context: <one paragraph: what the product is, the stack, what personal data it holds, what is deferred to the DevOps phase>.

Read: <plan or docs/02 + 07>, <project>/docs/06-data-model.md, the build-list security/auth sections <path>, the SRS security controls <path + sections>.

Return:
1. OBJECTIONS: insecure or expensive-to-retrofit items (framework auto-routes, default auth routes, public upload folders, CSRF with cookies, enumeration, timing, rate limits, tenancy enforcement, encryption design, admin panel exposure, audit protection, logs). Each: severity, why, concrete fix, build-now or safe-to-defer.
2. MUST-BUILD-NOW list.
3. SECURITY TEST CASES per module, one line each with the expected result (40–60).
4. FUTURE RISKS with mitigation.
Framework behaviour you are unsure of: say "verify". Max ~2,500 words.
```

## co-architect
```
Task: architecture review of a module plan before coding starts. Read-only; return text only.

Context: <stack, monorepo layout, local-first approach and which services are swapped in the DevOps phase>.

Read: <plan / docs/04, 05, 07>, <project>/docs/06-data-model.md, the build list <path>, SRS NFR and stack sections <path>.

Return:
1. OBJECTIONS to architecture, code structure or build order, each with a concrete fix (tenancy enforcement point, auth vs framework built-ins, jobs on multiple instances, long requests vs NFR time limits, snapshot/versioning design, uniqueness keys and DB constraints, library dependency rules, API spec generation, form-library maturity, swapping local services later).
2. INTERFACES: TypeScript signatures for the shared services (tenancy, audit, storage/files, email outbox, crypto, refs, settings, jobs, scheduler, rate limiter).
3. UNIT TEST PLAN per module: pure-logic units with 3–8 cases each and expected results; what belongs in integration vs E2E.
4. FUTURE ISSUES (scaling, performance, maintainability, upgrade, data migration) with mitigation.
5. DEVOPS PHASE: ordered steps with exit criteria.
6. DECISION REQUIRED blocks for choices the owner must make.
Do not restate the plan. Max ~3,000 words.
```
