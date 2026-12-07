---
id: ADR-0008
title: "Agents name a model tier, not a model"
status: approved
project: company
date: 2026-12-07
approved_by: <owner>
supersedes:
---

**Context:** Model names change often, and each tool uses its own names. Hard-coded names in every agent would break on each change.

**Decision:** Agents and skills name a tier: `cheap`, `standard` or `strong`. `registry/models.json` maps each tier to the model a tool offers. The installer resolves the tier when it installs an agent. A null mapping means the tool's default model is used until the name is verified.

**Reason:** One tier scheme works across Claude, Codex and Antigravity. Changing a model then means editing one file.

**Alternatives considered:**
- Model names in each agent: breaks on every model change and differs per tool.
- One model for everything: either too costly or too weak for hard work.

**Consequences:** The registry must be re-checked when models change; it records a `last_verified` date. Tools without a verified mapping fall back to their default, which can differ in cost and quality.

**Links:** `registry/models.json`, `company/model-guidance.md`, `install-to-claude.js`
