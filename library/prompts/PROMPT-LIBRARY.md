# AI Development Prompts (P1–P10 + S1)

Scope: any codebase (frontend, backend, full-stack). Replace <placeholders> with your task.
In Claude Code just say the code ("use P9", "P10", "P2 this") — each one is installed as a skill.
Outside Claude Code (claude.ai, other tools), copy the full text below.

| # | Prompt | When | Claude Code skill |
|---|---|---|---|
| P1 | Generic Recursive Data Traversal | Nested/tree data | `recursive-data-traversal` |
| P2 | Root Cause Analysis | Unclear bug | `dev-bug-investigation` |
| S1 | Senior Engineer — Full Lifecycle | Big feature | `senior-engineer` |
| P3 | Analyze First, Plan Before Coding | Needs design | `plan-before-coding` |
| P4 | Development Analysis & Implementation Rule | Scoped change | `plan-before-coding` |
| P5 | New Feature / Functionality | New component/API/module | `plan-before-coding` |
| P6 | Bug Fix | Known bug | `dev-bug-investigation` |
| P7 | Existing Code Change | Modify working behavior | `plan-before-coding` |
| P8 | Optimize / Simplify | Slow / complex code | `optimize-simplify` |
| P9 | PR Review | Before merge | `pre-pr-review` |
| P10 | Reliable Routing — cheapest reliable agents/models | Before delegating to agents | `reliable-routing` + `/agent-monitor` |

---

## P1 — Generic Recursive Data Traversal
```
Analyze the existing code and data structure carefully, then implement the required logic in a generic, reusable, recursive way.

Requirements:
- Inspect the actual structure of the provided data and existing implementation first.
- Do not assume a fixed nesting depth.
- Do not hardcode the solution around specific names, IDs, components, modules, or business entities unless already required by existing code.
- Preserve all existing behavior that is unrelated to this change.

Recursive traversal:
The data can contain nested structures through different properties (child collections, sibling collections, nested collections, query-like collections, grouped collections, nested objects/compositions, other recursive relationships). Traverse ALL relevant nested levels. A value/state generated at a parent level must be passed down to its descendants unless a new boundary/context is encountered. Every relevant leaf item must be processed regardless of depth.

Context propagation:
- Entering a new logical boundary: newContext = [...currentContext, newBoundary];
- Entering normal descendants: childContext = currentContext;
- Never reset the parent context when processing children, siblings, nested collections, or queries.
- Siblings each get their own context/index: [A,1], [A,2], [A,3]; each sibling's subtree uses its own context.
- Nested boundaries APPEND: [["A",2],["B",1]] is correct, [["B",1]] is wrong.

Leaf processing: generate/assign the value from the current context, preserve existing data, apply existing flags/metadata, continue with other branches.

Prefer a small reusable traversal layer (walkNode / walkCollection / walkItem). Do NOT write processChildren / processSiblingChildren / processQueryChildren / processSiblingQueryChildren.

Before modifying: understand the existing flow, reuse helpers, preserve validation/defaults/error handling, no unrelated changes, no unnecessary API/DB calls, avoid processing duplicate references twice.

Edge cases: null/undefined, empty arrays, missing properties, duplicate references, deep nesting, multiple sibling branches, multiple nested boundaries, mixed object/array.

Expected output: complete updated implementation, required helpers, minimal changes, concise explanation of the traversal/context flow, small example using the actual data. Use the REAL property names.
```


## P2 — Root Cause Analysis
```
Carefully evaluate the provided implementation and sample structures to pinpoint the underlying root cause.
1. Trace step-by-step — follow the logic and data flow from start to finish.
2. Verify — types, values, schema nesting, conditional branches, execution sequences, and edge cases like null or undefined.
3. Locate the deviation — the precise location where actual behavior diverges from expected.
4. Propose the fix — most efficient and least intrusive resolution only.
5. Submit minimal changes — modified code segments only where essential.
Do not make assumptions about unknown context or alter the existing system design without cause. Treat the provided artifacts as the definitive source of truth and anchor your analysis in their runtime state.
```


## S1 — Senior Engineer, Full Lifecycle
Full 10-phase text lives in `~/.claude/skills/senior-engineer/SKILL.md` (Understand system → Requirement → Data flow → Affected areas → Design → Implement → Edge cases → Performance → Error handling → Testing → Final checklist).
```
You are a senior software engineer working on an existing production codebase. Implement the requirement below. Do NOT start coding immediately — first understand the existing system and how the requirement fits the current architecture. Follow: 1) understand existing system & similar implementations, 2) break down the requirement (new/existing/modified/reused/removed), 3) trace the data flow UI → service → API → controller → service → DB → response → UI, 4) impact analysis per file, 5) design the smallest clean change, 6) implement incrementally explaining why/before/after, 7) edge cases, 8) performance, 9) error handling & data integrity, 10) testing checklist. Inspect actual code, don't invent APIs; reuse patterns; keep backend as source of truth; ask if critical requirements are unclear. Finish with: changed files, data flow summary, changes breakdown, risks & regression, testing checklist & final review.
Requirement: [PASTE]
```


## P3 — Analyze First, Plan Before Coding
```
First, understand the existing codebase and architecture. Identify the relevant files, components, APIs, services, database models, and existing implementation patterns.
Analyze the requirement end-to-end: UI and user flow, frontend logic and state, API request/response, backend logic and DB impact, validation and error handling, performance, edge cases, existing behavior and regression risks.
Before making any code changes, create a small step-by-step plan: 1) what changes, 2) where, 3) how the changes work together, 4) what existing patterns are reused, 5) risks/side effects.
Do not write or modify code until the approach is clear. Reuse existing patterns; avoid unnecessary refactoring, architectural changes or new abstractions. Preserve all functionality outside the requested change.
```


## P4 — Development Analysis & Implementation Rule
```
Before making any changes, understand the existing codebase relevant to the change: files, components, services, APIs, DB models, validation rules, and existing patterns. Analyze end-to-end and check frontend, backend, API, DB, UI/UX, error handling, performance, edge cases, security and regression risks where applicable. Reuse existing patterns and utilities; avoid unnecessary refactoring, duplication or new patterns.
First give a concise step-by-step plan: 1) what needs to change, 2) relevant files/modules, 3) how it integrates with the existing flow, 4) edge cases / regression risks, 5) why this approach.
Do not start coding until the approach is clear. Then implement with minimal, focused modifications, preserving all behavior outside the requirement.
```


## P5 — New Feature / Functionality
```
Implement the following requirement in the existing project.
Before changing anything, inspect the repository: relevant application, module, components, services, APIs, models, DB logic, shared libraries, utilities, and similar existing functionality. Reuse patterns from similar implementations. Trace the requirement end-to-end so it is consistent with the current frontend, backend, API, DB and state-management architecture.
First give a concise plan: relevant existing files, files to change/create, reusable code, frontend changes, backend/API/DB changes, validation/error handling/edge cases, regression/performance considerations. Do not start coding until the approach is clear.
While implementing: reuse existing components/services/utilities; don't duplicate functionality; no unnecessary dependencies; no unrelated refactoring; follow existing structure, naming and style; handle loading, empty, error and validation states; check frontend/backend API compatibility; avoid unnecessary API calls.
After implementing: review all changed files together, check side effects/regressions/duplicate logic, verify consistency with existing patterns, give a concise summary of what changed and why.
Requirement: [PASTE REQUIREMENT HERE]
```


## P6 — Bug Fix
```
Investigate this issue in the existing codebase before changing anything. Trace the affected flow and identify the actual root cause.
1. Explain the root cause and the proposed fix briefly.
2. Implement the smallest safe fix using existing project patterns.
3. Check related code paths for the same issue.
4. Verify existing behavior is not broken.
5. Summarize the root cause and fix after completion.
Bug: [YOUR BUG / ERROR]
```


## P7 — Existing Code Change
```
Understand the current implementation before making changes. Find where this behavior is handled and check for existing reusable logic.
1. Give a short plan first.
2. Implement the requested change.
Rules: modify only what is required; reuse existing patterns; avoid duplication and unnecessary refactoring; preserve all unrelated behavior; check for side effects and regressions after the change.
Change required: [YOUR CHANGE]
```


## P8 — Optimize / Simplify
```
Analyze the existing implementation and find high-confidence opportunities to improve performance, simplify logic, reduce duplicate work/API calls, or remove unnecessary complexity.
1. Explain what should be improved and why.
2. Implement only the worthwhile changes.
Rules: preserve existing behavior; avoid unnecessary refactoring or new dependencies; review the final implementation for regressions.
Code / Area: [YOUR CODE OR REQUIREMENT]
```


## P9 — PR Review
```
Review my current changes against the existing codebase before PR.
Check for high-confidence issues in: Correctness (logic errors, wrong assumptions), Regressions (broken existing behavior), API/Data flow (contract mismatches, missing error handling), Validation, Permissions/Security (authorization gaps, data exposure), Error handling (unhandled errors, silent failures), Performance (duplicate API calls, N+1, unnecessary renders), Edge cases (null, empty, concurrent, large data), Unnecessary implementation, Reusability (should an existing utility/service have been used?).
Report only actionable findings. For each: Severity (Critical/High/Medium/Low), File/Area (exact location), Issue, Recommended Fix.
Do not modify the code. If everything looks safe, say: "No high-confidence issues found."
```


## P10 — Reliable Routing (cheapest reliable way)
```
Before solving this, decide the cheapest RELIABLE way to do it — not the fewest tokens, not the most agents.
1. Set a reliability target from risk: trivial 0.70 · normal coding 0.85 · production 0.90 · security/data loss 0.97 · critical/irreversible 0.99.
2. Use the smallest setup that meets it, in this order: no agent (do it inline) → a tool (grep, tests, tsc, MCP) → one agent → parallel agents (only for independent sub-tasks) → plan + work + review (only for wide, high-risk changes). Spawn an agent only when its value (quality, time saved, errors avoided) beats its cost (tokens, latency, coordination).
3. Choose the model by expected total cost = first attempt + chance of failure × (retry + rework) + verification. cheap for mechanical work, standard for normal coding, strong for root-cause debugging, architecture and security. When unsure at ≥0.90, take the higher tier.
4. Quality gate before answering: if the evidence does not meet the target → verify with a tool → give better context → move up one model tier → change approach. Never re-run the same prompt on the same model.
5. Report only real numbers (tokens from the harness). Label estimates "Estimated". Never invent cost, tokens saved or confidence. Show what was done, not internal reasoning.
```
In Claude Code, `/agent-monitor` opens a live pane showing each agent's model, status, time, tool/MCP calls and real token usage, plus retries and escalations.


**🛰️ Using the `agent-monitor` mod with P10**

The mod (`~/.claude/mods/agent-monitor/`) loads on session start. To load it explicitly:
```
claude --plugin-dir ~/.claude/mods/agent-monitor
```
(If `claude` is not on PATH, use the full path to the Claude Code binary for your OS.)

1. Type `/agent-monitor` to open the pane. It also opens by itself on the first subagent spawn.
2. Run the P10 prompt. Each spawned agent gets a row, and child agents are nested under their parent.
3. While it runs, check that the agent graph matches the plan (e.g. 1 cheap search + 1 strong root-cause, not 5 sonnets).
   Rows tagged `[retry]` or `[escalated]` mean the quality gate stepped in.
4. When it finishes, put the token numbers from the pane in your report. They're the real figures.

Example prompt:
```
P10 — Reliability 0.90. /agent-monitor is open. Find why <symptom> happens in <area>. One cheap Explore agent to locate the relevant code, then root-cause on strong. When done, report each agent's model, status and tokens from the monitor.
```

What the pane looks like (layout only; the values here are made up, real ones come from the harness):
```
✓ Locate cardinality sync registry · Explore
    completed · cheap · 42s · 11 tools · 18,240 tok
● Root-cause sync loss on menu switch · general-purpose
    working · strong · 1m35s · 7 tools (2 MCP) · … tok · last: Read
────────────────────────────────────────
Agents              2 spawned · 1 active · 1 done · 0 failed
Tool calls          24 (main 6)
MCP calls           2
Retries / escalations 0 / 0 (derived)
Tokens · agents     18,240
Tokens · main loop  31,502 over 4 turns
```
Status icons: `○` queued · `●` working · `⏳` waiting · `◌` idle · `✓` completed · `✗` failed · `■` killed · `⊘` refused.
The pane doesn't show cost or "tokens saved", because there's no real baseline to compare against.

## P11 — Legacy Requirements Recovery
```
Recover the requirements of this legacy system from its code, database, routes, jobs, tests and documents. Do not assume the old documents are correct. For each behaviour write "The system does X when Y" with evidence (file:line or test name) and a confidence level: Verified, Read or Inferred. List business rules, contradictions between code and documents, and questions for me. Read only; do not change code. Output: FR, NFR and BR lists with IDs.
```

Skill: `legacy-requirements-recovery`

## P12 — New Project Kickoff
```
Start a new project: <one-line idea>. Produce: problem statement and success measure, users and their top three jobs, in-scope and out-of-scope lists, the smallest MVP that proves the core job, two or three stack options with trade-offs (recommend one, with version), a repository setup checklist with no secret values, and a first milestone of three to five tasks with exit criteria. No code until I approve the scope. Keep it to two pages.
```

Skill: `new-project-kickoff`

## P13 — DevOps Release Check
```
Review the release path for <project or repo>. Check the build (pinned, reproducible), CI tests, image pinning, container user, secret handling, migrations and their reversibility, the rollback step, health checks, monitoring and alerts, and the approval record. Mark each check PASS, FAIL or NOT CHECKED with evidence and the command I can run. Do not deploy. Give a recommendation: release, release with named risks, or hold.
```

Skill: `devops-release-check`

## P14 — Forward Deployed Engineering Visit
```
I am visiting <customer or site> to connect our product to their workflow. Prepare: goals, people, systems and data access needed, risks, and who approves changes. During the visit, record each workflow step, workaround and wait time. After it, write a field note: done, learned, blocked, decisions needed, and product requests with evidence (who, how often, cost). No customer data or secrets in the notes.
```

Skill: `forward-deployed-engineer`

## P15 — First-Principles Challenge
```
Challenge this plan from first principles: <plan or decision>. State the claim in one sentence. List its assumptions and mark each Verified or Assumed. For each assumption, name what would prove it false and the cheapest check. Map first-, second- and third-order effects. List alternatives, including doing nothing. Give a verdict: keep, change, or test first, with the test and its pass condition. No flattery.
```

Skill: `first-principles-challenge`

## P16 — Codebase Walkthrough for a New Developer
```
Explain this codebase to a developer who joins today: <repo or module>. Give the run, test and build commands from the project's own files, the entry points, one common flow step by step with file:line, the main data model, a table of the five most common changes and the files to touch, the risky shared code, and the known gaps. Cite file:line for every claim. Read only.
```

Skill: `codebase-walkthrough`

## P17 — SDLC Stage Check
```
Where does <project> stand in the lifecycle? Find the current stage from evidence (tickets, branches, documents, CI status). For each gate (requirements, design, build, test, release, run), mark Met, Missing or Unknown with the evidence. Then list the missing artifacts for the next stage and the decisions I need to make. Mark a gate Met only with evidence. Do not move the project forward.
```

Skill: `sdlc-stage-check`

## Quick reference
| Situation | Use |
|---|---|
| New feature with full analysis | S1 or P5 |
| Quick scoped change | P4 or P7 |
| Plan before any code | P3 |
| Nested/recursive data | P1 |
| Debugging a bug | P2 or P6 |
| Performance or cleanup | P8 |
| Before merging a PR | P9 |
| Deciding agents / model for a task | P10 |

Rules from the Engineering AI Playbook: every AI output is human-reviewed before commit/merge/publish · never paste passwords, API keys, client credentials, production DB exports or NDA data · Critical/High PR findings fixed before merge.
