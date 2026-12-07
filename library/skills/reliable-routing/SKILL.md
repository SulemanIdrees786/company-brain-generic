---
name: reliable-routing
description: Use before spawning subagents, running a workflow, or choosing a model for delegated work - and when the user says "P10", "cheapest reliable way", "which model", "should we use agents", "route this", "reliability threshold". Picks the smallest agent graph and the model tier with the lowest expected total cost that still meets a risk-based reliability target.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Reliable Routing

One question governs every decision: **what is the cheapest reliable way to solve this correctly?**
Not the fewest tokens, and not the most agents. A strong model used once often costs less than a cheap one used three times plus the cleanup.

The `agent-monitor` mod (`/agent-monitor`) shows the result live: each agent's model, status, tool/MCP calls and harness-reported tokens, plus retries/escalations. Use it to check that routing went the way this skill says.

## 1. Set the reliability target from risk

| Task risk | Target | Examples |
|---|---|---|
| Trivial | 0.70 | formatting, renames, lookups of a known file |
| Normal | 0.85 | everyday coding, searches, small fixes |
| Production | 0.90 | FE/BE changes that ship, data-shape changes |
| Security / data loss | 0.97 | auth, permissions, migrations, deletes, bulk writes |
| Critical operation | 0.99 | prod deploys, irreversible ops: confirm with the user too |

The user can override any value ("threshold 0.95 for this"). An override holds for the task, not the session, unless they say otherwise.

## 2. Pick the smallest graph that can meet it

Try these in order and stop at the first one that is sufficient:

1. **No agent.** Do it inline. This is the default when you already know the file, symbol or fact, or the job is a single edit.
2. **A tool, not an LLM.** Grep/Glob/Bash/tsc/tests/MCP give exact answers. Never spend reasoning tokens on what a tool can determine.
3. **One agent.** Delegate a broad search (Explore) or a self-contained job, so file dumps stay out of the main context.
4. **Parallel agents.** Only for 2+ truly independent sub-tasks where wall-clock time matters.
5. **Plan → work → review.** Only when the target is ≥0.90 *and* the change is wide (many files, cross-repo, or unfamiliar code).

Spawn an agent only when `value > cost`:
- value = quality gained + time saved + errors avoided + main context kept clean
- cost = tokens + latency + coordination overhead + the risk of a lossy hand-off summary

Never build the 5th shape when the 1st one is enough. A workflow (many agents) needs the user's explicit opt-in.

## 3. Pick the model by expected total cost

```
expected_total_cost = first_attempt + P(fail) × (retry + rework) + verification
```

| Agent `model` | Use for | Typical P(fail) on |
|---|---|---|
| `cheap` | mechanical work: file searches, listing, summarising one known file, boilerplate | multi-step reasoning: high |
| `standard` | normal coding, focused debugging, one-repo exploration | subtle, cross-cutting bugs: medium |
| `strong` | root-cause debugging, architecture, security review, anything at ≥0.97 | low |
| omitted | inherits the parent: fine when the job is as hard as the parent's own | - |

Rules of thumb:
- Debugging with unknown cause → start at `strong`. A cheap model's wrong root cause costs more than the token gap.
- Bulk mechanical fan-out (N files, same simple check) → `cheap`.
- When unsure between two tiers at a target ≥0.90 → take the higher one.
- `fable` is available, but its place on this ladder hasn't been measured here, so use it only when the user asks.
- Set `effort` only when the user or a skill asks for it.

## 4. Quality gate before returning

Ask: does the evidence meet the target?

- **Yes** → return, citing the evidence (test output, tsc exit 0, grep hits).
- **No** → do the cheapest step that changes the odds, in this order:
  1. **Verify** with a tool (run the test, type-check, grep the call sites).
  2. **Improve the input**: give the agent the missing context, file paths or failing output.
  3. **Escalate** one model tier.
  4. **Change strategy**: a different decomposition, or do it inline.

**Never** re-run the same prompt on the same model. That is a retry with the same failure odds. The monitor flags a same-task respawn as `retry`, and one on a higher tier as `escalated`.

Stop when another round would barely change the outcome, and say what is still unverified.

## 5. Reporting

- Report tokens only from the harness (the monitor, an agent's usage). If a number is an estimate, label it **Estimated**. Never invent cost, "tokens saved", or confidence percentages.
- Describe what was done (searched, delegated, tested, escalated), not private reasoning.
