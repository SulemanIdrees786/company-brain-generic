# graphify
- **graphify** (`~/.claude/skills/graphify/SKILL.md`) - any input to knowledge graph. Trigger: `/graphify`
When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

# Working rules (apply every session)
1. **Think before coding** — understand the problem, read the relevant code, and state the approach before editing.
2. **Simplicity first** — pick the simplest solution that works. No extra abstractions, options, or features nobody asked for.
3. **Surgical changes** — touch only what the task needs. No unrelated refactors, renames, or formatting changes.
4. **Goal-driven execution** — define what "done" means, work toward it, and verify it (run it, test it) before saying it's done.
5. **Stay to the point in writing** — reports, documents, commit messages, PR descriptions, and summaries are short and factual. No exaggeration, no filler, no inflated claims.
6. **Always ask before any change** — even small ones. Describe the change and wait for approval before editing. Skip asking only when the user explicitly says so for that task.
7. **Prefer lower models when they can do the job** — if a task (search, simple edits, data generation, summaries) can be done reliably by a cheaper model (e.g. Cheap or Standard subagents), propose it and ask the user before using it. State which model and why.
8. **Use matching tools automatically** — when a command fits an available skill, prompt (P1–P10), mod, MCP server, plugin, or extension (e.g. VS Code integrated browser, claude-mem), use it without being asked, and say which one in one line. Rule 6 still applies: ask before making changes.

# Dev skills
- Repos or projects with code → `dev-feature`, `dev-fix`, `dev-bug-investigation`, `dev-browser-testing`, `dev-git-workflow`, `dev-ship`.
- Read project details from CLAUDE.md, then the project's memory notes, then package.json / git remote. Ask only for what is still missing, and save the answers to project memory.
