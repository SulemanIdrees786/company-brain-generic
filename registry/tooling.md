# Tooling

External tools that work well with this brain. The data is in `tooling.json`. Nothing here is installed automatically: you run each install command yourself, after reading it.

Check what is installed on your machine with:

```
node registry/tooling-check.js
```

The check prints names only. It writes nothing and installs nothing.

## Status

- **recommended:** install it.
- **optional:** install it if you want it. It may overlap a skill in this brain.
- **skip:** not needed for company work.

## Plugins

| Plugin | Status | What it adds | Overlaps with the brain |
|---|---|---|---|
| context7 | recommended | Current library documentation | Used by `co-docs-lookup` |
| superpowers | optional | TDD, debugging, collaboration skills | `tdd-workflow`, `systematic-debugging` |
| code-review | optional | Multi-agent PR review | `pre-pr-review`, `co-reviewer` |
| code-simplifier | optional | Simplifies code, keeps behaviour | `optimize-simplify` |
| frontend-design | optional | Frontend UI and UX skill | `company-design` |
| caveman | optional | Very short answer style | Principle 5 |
| claude-code-setup | optional | Suggests hooks, skills and agents | `automation-recommender` |
| impeccable | optional | Frontend design commands | `company-design` |
| mattpocock-skills | optional | Grilling, TDD, domain modelling | `requirements-grilling`, `tdd-workflow` |
| serena | optional | Semantic code navigation (needs a local server) | `minimal-context` |
| claude-mem | optional | Memory across sessions; stores session data on your machine | `memory/` folder |
| task-observer | optional | Logs workflow friction and proposes skill changes | `session-retrospective` |
| compound-engineering | skip | Brainstorm, plan, review | Most of the brain |
| ecc | skip | Very large set (71 agents, 311 skills); costs many tokens to load | Most of the brain |

Install a plugin with `/plugin install <name>@<marketplace>`. The command for each one is in `tooling.json`.

## MCP servers

| Server | Status | Needs |
|---|---|---|
| context7 | recommended | Nothing |
| playwright | recommended | Nothing |
| chrome-devtools | optional | Chrome |
| perplexity | optional | `PERPLEXITY_API_KEY`, which you add yourself |
| firecrawl | optional | `FIRECRAWL_API_KEY`, which you add yourself |

Add a server with `claude mcp add`. Never paste a key into a shared file.

## VS Code extensions

| Extension | Status | Why |
|---|---|---|
| dbaeumer.vscode-eslint | recommended | Shows the lint rules that match `prohibited-practices.md` |
| esbenp.prettier-vscode | recommended | Consistent formatting |
| ms-playwright.playwright | recommended | Run and debug Playwright tests |
| angular.ng-template | optional | Angular templates only |

## Built in, nothing to install

- Document skills (docs, docx, pdf, pptx, xlsx) and skill-creator come with claude.ai.
- claude.ai connectors are not stored on disk. Reconnect them in the claude.ai connector settings.

## Keeping this current

- Edit `tooling.json`, then regenerate nothing: this file is hand-written. Keep the two in step.
- Re-check each plugin's status when its marketplace changes.
