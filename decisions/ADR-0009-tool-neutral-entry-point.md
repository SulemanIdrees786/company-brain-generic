---
id: ADR-0009
title: "One tool-neutral entry point: AGENTS.md"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** The same rules must work in several AI coding tools. Copies of the rules in each tool's file drift apart.

**Decision:** `AGENTS.md` is the single entry point for every tool. Tool-specific files (for example `CLAUDE.md`, `GEMINI.md`) are short pointers to it. Installers copy skills into each tool's folder. New rules are added to `AGENTS.md` or the library, never only to a tool file.

**Reason:** One source of rules keeps tools consistent and makes changes easy to review.

**Alternatives considered:**
- Full rule copies per tool: drift within weeks.
- One tool only: not portable to other tools the team uses.

**Consequences:** Codex and Antigravity agent formats are not yet documented, so agents are installed for Claude only. Skills are copied for all three tools.

**Links:** `AGENTS.md`, `install-to-claude.js`, `adapters/`
