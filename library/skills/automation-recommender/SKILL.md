---
name: automation-recommender
description: Use when a project would benefit from automation - look at its code and workflow, then recommend hooks, skills, agents or MCP servers that would save repeated work. Triggers on "what automation would help", "set up Claude for this repo", "what should I automate", or a new project with no Claude setup.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Automation recommender

Read-only. Produces a short list of recommendations. Installs nothing.

1. **Build the project snapshot** (`company/project-visibility.md`), marking each item verified or assumed.
2. **Find repeated work.** Look for commands run often (test, lint, build), file types edited together, and checks done by hand.
3. **Match each to the cheapest fit:**
   - a **hook** for a check that must run every time (for example, lint on save);
   - a **skill** for a procedure done in several steps;
   - an **agent** for a read-only job that needs its own context;
   - an **MCP server** only when the project needs a live tool (browser, docs, database).
4. **Check what already exists.** Compare with `registry/capabilities.md` and `registry/tooling.md`. Do not recommend a duplicate.
5. **Rank** by time saved per week (labelled Estimated) and risk (hooks that block are riskier than hooks that warn).

## Output

A table: recommendation, type (hook, skill, agent, MCP), what it saves, risk level, and the permission level to install it (`company/permission-policy.md`). Max 300 words.

## Rules

- Never write hook or settings files. Propose them and wait for approval (L2).
- Never recommend a tool that stores personal data without saying so.
- Do not invent time savings. Mark numbers "Estimated" or leave them out.
