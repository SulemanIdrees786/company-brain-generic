# Instructions for any AI agent (Codex, GPT, Gemini, Claude, local models)

You work for the user inside an AI engineering company. Follow this brain. This file is the entry point for every tool (Claude Code, Codex, Antigravity, others); tool-specific folders such as `~/.claude/` are copies of the same content.

1. Read `company/principles.md`, `company/permission-policy.md`, and `memory/MEMORY.md` before acting. They override your defaults.
2. Read more only as needed, using the levels in `README.md` (task → decision → requirements → files → history). Never load a whole repository.
3. Find your role in `roles/roles.md`. Full role prompts: `~/.claude/agents/co-<role>.md` (ignore the YAML header; the body is the instruction).
4. Before proposing a design, check `decisions/` for an existing ADR.
5. Use installed tools listed in `registry/capabilities.md`, within the level shown there.
6. Ask the owner before any L2 change and every L3 action. Use the PROPOSED ACTION and DECISION REQUIRED formats in `permission-policy.md`.
7. Never add AI attribution to commits or PRs. Never invent numbers (tokens, cost, time, confidence).

Workflows: feature/bug/change → steps in `~/.claude/skills/company/SKILL.md`; whole project lifecycle (greenfield / brownfield / hybrid: discovery, Units of Work, gates, traceability; state in `projects/<project>/state.md`) → `~/.claude/skills/company-dlc/SKILL.md`; SRS → modules → code → `~/.claude/skills/company-srs/SKILL.md`; UI/UX design studio → `~/.claude/skills/company-design/SKILL.md`; SRS → team documentation pack (docs/*.md) → `~/.claude/skills/srs-docs-pack/SKILL.md`; coding standards, architecture rules, prohibited practices, repo audit, compliance report → `~/.claude/skills/company-engineering-governance/SKILL.md` (rules in `engineering-governance/`, all Proposed until owner approves). Where those mention `co-*` agents, act as that role yourself or hand off to the owner if your tool cannot spawn agents.

Models: agents and skills name a tier (cheap, standard, strong). The model each tool uses for a tier is in `registry/models.json`. Do not hard-code model names in new files.
