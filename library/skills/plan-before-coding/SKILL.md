---
name: plan-before-coding
description: Use when asked to add a new feature/component/API/workflow, change existing working behavior, or make a scoped day-to-day code change in an existing codebase - or when the user says "P3", "P4", "P5", "P7", "plan first", "analyze first", "pehly plan do". For large features needing full 10-phase analysis use senior-engineer (S1) instead.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Analyze → Plan → Implement (P3 / P4 / P5 / P7)

**No code until the plan is clear.** Understand the existing system, reuse its patterns, change only what is required.

## Pick the mode
| Situation | Mode | Stop after plan? |
|---|---|---|
| Big/unclear change, design matters | **P3** Analyze first | Yes — wait for OK |
| Day-to-day scoped change | **P4** Dev analysis rule | Short plan, then implement |
| New component / API / module / workflow | **P5** New feature | Yes — wait for OK |
| Modify currently working behavior | **P7** Existing code change | Short plan, then implement |
| Large feature, full lifecycle | use **senior-engineer (S1)** | — |

## 1. Analyze (all modes)
Find the relevant files, components, services, APIs, models, validation, and **an existing implementation of something similar** (cite it). Trace end-to-end: UI/user flow → frontend state → API → backend → DB → response. Note edge cases and regression risks.

## 2. Plan (concise)
1. What changes
2. Where (exact files)
3. How the pieces integrate with the existing flow
4. What existing code/patterns are reused
5. Risks / side effects / edge cases
(P5 also lists: frontend, backend/API/DB changes, validation, loading/empty/error states.)

## 3. Implement
- Minimal, focused changes; follow existing naming, structure, style.
- Don't duplicate existing functionality, add dependencies, or refactor unrelated code.
- Handle loading, empty, error, validation; check frontend/backend API compatibility; avoid extra API calls.

## 4. After (P5 / P7)
Review all changed files together → side effects, duplicate logic, consistency with patterns → short summary of what changed and why.
