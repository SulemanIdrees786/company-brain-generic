# Company Brain

Shared, generic knowledge for AI assistants: rules, roles, skills, prompts, tool setup and memory. Any tool can use it: Claude Code, Codex, Antigravity, GPT, Gemini or a local model. Start with `AGENTS.md`.

It is read, not run. An installer can copy the parts that Claude Code needs into `~/.claude/`. Replace every `<your-name>` and `<placeholder>` with your own values before use.

## Contents at a glance

| Area | Count | Where |
|---|---|---|
| Agents (company roles and scouts) | 34 | `library/agents/co-*.md` |
| Skills (Claude Code) | 53 | `library/skills/` |
| Prompts (P1–P17, S1) | 18 | `library/prompts/` |
| MCP servers | 5 | `registry/tooling.json` |
| Plugins | 14 | `registry/tooling.json` |
| VS Code extensions | 4 | `registry/tooling.json` |
| Mods (hooks) | 4 | `library/mods/` |
| Architecture decisions (ADRs) | 7 | `decisions/` |
| Memory files | 14 | `memory/` (includes the index, `MEMORY.md`) |

## Install on a new machine

```
node install-to-claude.js                      # brain goes to ~/company-brain
node install-to-claude.js "<path-to-brain>"    # or use an existing folder
```

What the installer does:
1. Copies the brain to the target folder (skips `.git`).
2. Replaces the `{{BRAIN}}` placeholder in every text file with the real path, so skills and agents can find the brain.
3. Copies `library/skills/`, `library/agents/`, `library/mods/` and the prompt library (`PROMPT-LIBRARY.md`, `PROMPTS.md`) into `~/.claude/`.

Other tools:
- **Codex** reads `AGENTS.md` at the repository root automatically. `node install-to-claude.js --codex` also copies the skills to `~/.codex/skills/`.
- **Antigravity** reads `AGENTS.md` and `.agents/rules/*.md`. `node install-to-claude.js --antigravity` copies the skills to `~/.gemini/config/skills/`. Copy `adapters/antigravity/rules/company-brain.md` into your workspace `.agents/rules/`. To build one workflow per skill, run `node adapters/antigravity/build-workflows.js` (the workflow folder name is not confirmed in the official docs).

What it does **not** install. Copy these by hand:
- `library/skills-claude-ai/`: 16 generic skills for the claude.ai web app (document workflow, coding helpers, daily brief). The installer does not copy them; copy a skill by hand into the claude.ai skills area if you want it.
- `library/config/CLAUDE.md` and `settings.json`: your global Claude settings. Copying them would overwrite your own.
- MCP servers and plugins: see "Tools and integrations" below for the install commands.

Files with the same name in `~/.claude/` are overwritten. Nothing is deleted.

After adding a skill, agent or mod to `library/`, run `node registry/scan.js` to refresh `registry/capabilities.md`. The scan reads only the brain's own `library/` folder, so its output contains no personal data.

## How to read the brain (levels)

Read the smallest amount that answers the task. Go one level deeper only when the current level is not enough.

| Level | Read | When |
|---|---|---|
| L0 | The task itself | Always |
| L1 | `company/principles.md`, `company/permission-policy.md` | Always (short) |
| L2 | `decisions/` ADRs that touch the task | Before proposing a design |
| L3 | `projects/<repo>/` context, requirements, architecture | Project work |
| L4 | Relevant source files and symbols (search, don't dump) | Implementation |
| L5 | Git history of those files | Regressions, "why is it like this" |
| L6 | Whole repository | Almost never |

For problem investigation (bugs, failures), the depth levels D0–D5 in `company/investigation-depth.md` apply instead: start at the symptom, go one level at a time, and stop at the first level that verifies the cause.

## Folder map

| Path | What it holds |
|---|---|
| `AGENTS.md` | Entry point for any AI tool |
| `company/principles.md` | How work is done: think first, simplicity, surgical changes, ask before changing |
| `company/permission-policy.md` | Permission levels L0–L4 (see "Permissions and approval" below) |
| `company/engineering-standards.md` | Gates, commits, bug handling, reports |
| `engineering-governance/` | Engineering rules (status: **Proposed**, see below) |
| `roles/roles.md` | Each AI role: job, model, effort level and allowed tools |
| `decisions/` | Architecture Decision Records, one file per decision, plus `ADR-template.md` |
| `memory/` | Standing rules, lessons, recurring issues and project notes (`MEMORY.md` is the index) |
| `projects/<repo>/` | Per-project context: profile, state, requirements, architecture, traceability. Created when a project first uses the brain |
| `projects/_template/` | Empty project template for the `company-dlc` lifecycle |
| `registry/` | `capabilities.md` (generated list), `capabilities-meta.json` (risk and role limits), `scan.js` (capabilities from the library), `tooling.json` and `tooling.md` (recommended external tools), `tooling-check.js` (read-only check of what is installed) |
| `library/` | Skills, agents, mods, prompts and config, ready to copy |

## Agents (company roles)

36 agents are in `library/agents/`. Five of them (`co-legacy-analyst`, `co-release-gate`, `co-challenger`, `co-onboarding-guide`, `co-lifecycle-status`) mirror skills, for use when a read-only agent fits better. `co-independent-reviewer` reviews code from another tool using the diff alone. `co-docs-lookup` finds current library documentation (cheap tier, read-only). Each one is a subagent that the orchestrator skills (`company`, `company-dlc`, `company-srs`) call by role. `co-context-scout` is a read-only, low-cost scout used for project discovery. `co-rule-author` drafts engineering rules, and `co-version-scout` reports exact versions for audits; both are used by `engineering-governance/`.

| Group | Agents |
|---|---|
| Requirements and product | `co-ba` (business analyst, SRS), `co-pm` (product manager), `co-ux` (user journeys, UI states) |
| Design | `co-creative-director`, `co-ui-designer`, `co-design-system`, `co-design-engineer`, `co-design-critic`, `co-motion`, `co-a11y` |
| Architecture and build | `co-architect` (tech lead, modules, tasks), `co-coder` (implements an approved plan), `co-mech-coder` (renames and config edits) |
| Quality and review | `co-test-writer`, `co-reviewer` (code review before merge), `co-failure-analyst` (test failures and bugs), `co-security` (auth, input, secrets), `co-investigation-lead` (runs a bug investigation level by level, read-only), `co-evidence-checker` (checks each claim in a report has evidence at its stated level) |
| Delivery and coordination | `co-devops` (pipelines, release), `co-researcher` (lookups), `co-docs-lookup` (current library docs), `co-context-scout` (read-only area mapping), `co-meeting-chair` (turns disagreements into options), `co-writer` (docs and commit messages) |

The governance agents (`co-standards-orchestrator`, `co-repo-auditor`, `co-compliance`) and the rule-authoring and version agents are described in `engineering-governance/README.md`.

## Skills (Claude Code)

53 skills are in `library/skills/`. Read the `description:` line of each `SKILL.md` to see when it fires.

| Group | Skills | Purpose |
|---|---|---|
| Orchestration | `company`, `company-dlc`, `company-srs`, `company-design`, `srs-docs-pack` | Route a task to the company roles; run a full AI-DLC project lifecycle; turn an SRS into modules and code; run the design studio; make a documentation pack |
| Development flow | `dev-feature`, `dev-fix`, `dev-bug-investigation`, `dev-browser-testing`, `dev-git-workflow`, `dev-ship` | Feature work, bug fixes, root-cause investigation, browser testing, git actions, shipping a branch with a PR |
| Context and discovery | `minimal-context`, `project-discovery`, `parallel-code-work` | Read the fewest files needed; map an existing project with parallel read-only scouts; split a large change across agents by file ownership |
| Planning and quality | `plan-before-coding`, `requirements-grilling`, `senior-engineer`, `optimize-simplify`, `pre-pr-review`, `reliable-routing`, `tdd-workflow`, `systematic-debugging` | Plan before coding; questions before a vague build; full lifecycle for big features; simplify slow code; review before PR; cheapest reliable model; failing test first; root cause before a fix |
| Autonomy and checks | `iterate-until-green`, `installed-api-check`, `workspace-fleet`, `design-reference-scan` | Bounded fix loop; verify a call against the installed version; parallel git worktrees reviewed before merge; patterns from references without copied branding |
| Backend developer | `api-design-review`, `schema-migration-safety`, `background-jobs-design`, `authz-permission-review`, `backend-test-strategy`, `third-party-integration` | API contracts; safe migrations; jobs and queues; access control; test levels; external services |
| Role packs | `role-backend-developer`, `role-frontend-developer`, `role-qa-engineer`, `role-devops-engineer`, `role-business-analyst`, `role-product-manager`, `role-solution-architect`, `role-forward-deployed-engineer` | Per role: which skills to use, in order, and the checks for that role |
| Roles and lifecycle | `new-project-kickoff`, `legacy-requirements-recovery`, `sdlc-stage-check`, `devops-release-check`, `forward-deployed-engineer`, `first-principles-challenge`, `codebase-walkthrough` | New product scope; requirements from old code; gate status; pipeline and release review; customer-site work; stress-testing a plan; onboarding a developer |
| Setup and learning | `automation-recommender`, `session-retrospective` | Hooks, skills and agents a project would benefit from; lessons for the owner to approve |
| Data and code helpers | `recursive-data-traversal`, `bulk-test-data-csv`, `change-doc`, `graphify` | Nested data; large test CSVs; plain-language change documents; knowledge graph of a codebase |

library/skills-claude-ai/ holds 16 more skills for the claude.ai web app. The installer does not copy them.

## Prompts (P1–P17 and S1)

`library/prompts/PROMPT-LIBRARY.md` is the reference for the daily prompts. Each prompt maps to one skill.

| Prompt | Use it when | Skill |
|---|---|---|
| P1 Recursive Data Traversal | Nested or tree data | `recursive-data-traversal` |
| P2 Root Cause Analysis | Bug with unclear cause | `dev-bug-investigation` |
| P3 Analyze First, Plan Before Coding | Needs a design | `plan-before-coding` |
| P4 Development Analysis and Implementation Rule | Scoped change | `plan-before-coding` |
| P5 New Feature | New component, API or module | `plan-before-coding` |
| P6 Bug Fix | Known bug | `dev-bug-investigation` |
| P7 Existing Code Change | Changing working behaviour | `plan-before-coding` |
| P8 Optimize and Simplify | Slow or complex code | `optimize-simplify` |
| P9 PR Review | Before merge | `pre-pr-review` |
| P10 Reliable Routing | Before delegating to agents or models | `reliable-routing` + `/agent-monitor` |
| S1 Senior Engineer, Full Lifecycle | Large feature | `senior-engineer` |
| P11 Legacy Requirements Recovery | Old system with no current spec | `legacy-requirements-recovery` |
| P12 New Project Kickoff | Starting a new product | `new-project-kickoff` |
| P13 DevOps Release Check | Before a release | `devops-release-check` |
| P14 Forward Deployed Engineering Visit | Customer-site work | `forward-deployed-engineer` |
| P15 First-Principles Challenge | Stress-testing a plan | `first-principles-challenge` |
| P16 Codebase Walkthrough | Onboarding a developer | `codebase-walkthrough` |
| P17 SDLC Stage Check | Lifecycle status | `sdlc-stage-check` |

`library/prompts/PROMPTS.md` holds short codes and the other prompts. The installer copies both files to `~/.claude/`.

## Model tiers

Agents and skills say `cheap`, `standard` or `strong`, never a model name. `registry/models.json` maps each tier to the model of each tool (Claude, Codex, Antigravity). The installer reads that map: on Claude, agents get the right `model:` line when they are installed.

- `node registry/resolve-models.js show`: print the current map.
- `node registry/resolve-models.js check`: ask each provider whether the configured model IDs still exist. It needs the API key in an environment variable (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`); the key is never stored.
- When a model is renamed or retired: edit `registry/models.json`, run `check`, then run the installer again. No agent or skill needs editing.

Codex tiers come from the official Codex models page (snapshot, December 2026). Antigravity names are not filled in yet, because its official model page has conflicting snapshots; `null` means the tool's default model is used. Claude agents are installed with the tier's model. Model ID checks run only when `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` is set. Agents are not installed for Codex or Antigravity, because their agent format is not documented here.

## Tools and integrations

External tools that work well with this brain, with install commands, status (recommended, optional, skip) and overlaps with the brain's own skills: `registry/tooling.md` (data in `registry/tooling.json`). Nothing is installed automatically.

Check what is installed on your machine with `node registry/tooling-check.js`. It prints names only and installs nothing.

**Mods (6):**
- `company-gate`: a hook that asks for approval before any L3 action (push, merge, deploy, migration, destructive delete, external writes). Register it from `hooks/hooks.json`.
- `esg-guard`: warns, never blocks, when an Edit or Write adds a pattern the engineering-governance rules mark as auto-checkable.
- `retry-guard`: warns, never blocks, after the same shell command fails three times without succeeding, so a retry loop stops and reports.
- `agent-monitor`: a live "Agent Activity Monitor" pane. It tracks agent spawns, tool calls and turn completions, which supports the routing checks in P10. Includes tests in `tests/`.
- `repro-first-guard`: warns, never blocks, once per session when source code is edited before any test or run command. Reproduce the failure first (see `company/investigation-depth.md`).
- `search-budget-guard`: warns, never blocks, after 20 reads and searches in a row with no edit, so an investigation that has gone too deep gets stated and reported.

## Permissions and approval

Defined in `company/permission-policy.md`:

| Level | Name | Approval |
|---|---|---|
| L0 | Read: read code, docs, git history, registry | None |
| L1 | Propose: plans, designs, drafts in chat | None (output is a proposal) |
| L2 | Build: edit files, add dependencies, local commits, branches | Once per approved plan |
| L3 | Dangerous: production deploy, migrations, deleting files or records, auth and IAM changes, secrets, billing | Every time, explicit |
| L4 | Release: production deploy and release tags | L3 approval plus a green release gate |

Only an explicit "yes / go / ok / approved / proceed" opens a gate. Silence or "looks good" does not. Each capability's minimum level is recorded in `registry/capabilities-meta.json`.

## Token efficiency

- Read the smallest amount that answers the task (`minimal-context`).
- Map an existing project once, save the profile, and reuse it (`project-discovery`).
- Use the cheapest model that can do the job: cheap for search and summaries, standard for scoped coding, strong for root-cause and security work. `reliable-routing` makes that choice.
- Split a large change only when the parts are independent (`parallel-code-work`). Coordination costs tokens too.

## Engineering governance (status: Proposed)

`engineering-governance/` holds engineering rules. Every rule is **Proposed** until the owner approves it, and none has been checked against real repositories yet.

| File | What it defines |
|---|---|
| `rule-tiers.md` | Three tiers: **Mandatory** (violation fails and blocks), **Recommended** (warning only), **Context-dependent** (justify, never enforce). Rule IDs look like `ANG-001`, `SEC-002`. Areas: GEN, ANG, RCT, NOD, NET, PY, DB, API, SEC, TST, GIT, DOP |
| `prohibited-practices.md` | Forbidden practices, each with a reason, an alternative and an enforcement method |
| `project-audit-template.md` | Template for auditing one repository: what was verified and what was assumed |
| `compliance-report-template.md` | Template for one compliance review |

Framework standards (Angular, React, Node/NestJS, .NET, Python, databases, API) are not written yet. The plan is to audit one repository per framework first, then write each standard from what the audit finds.

`company/engineering-standards.md` covers gates, commits and reports. It is separate from the governance folder.

## Decisions and memory

- `decisions/` holds 7 ADRs, numbered ADR-0007 to ADR-0013, plus `ADR-template.md` and an index in `decisions/README.md`. Read the ADRs that touch the task before proposing a design (level L2).
- `memory/MEMORY.md` is the index. The other files hold standing rules (`feedback_*.md`), lessons (`lessons.md`), recurring problems (`recurring-issues.md`) and project notes. Memory files contain no personal details: put your own facts in your own memory, not in this shared brain.

## Keeping it current

- New skill, agent or mod added to `library/`: run `node registry/scan.js` to regenerate `registry/capabilities.md`. Plugins and MCP servers are per-machine and are not listed.
- Change a capability's risk level or role limits: edit `registry/capabilities-meta.json`, then re-run the scan.
- `registry/capabilities.md` is generated from `library/` only. Re-run the scan after any change there; it contains no personal data.
- A decision approved by the owner: new file in `decisions/` from `ADR-template.md`.
- A correction from the owner: one line in `memory/lessons.md`.
