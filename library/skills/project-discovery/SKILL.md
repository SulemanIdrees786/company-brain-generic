---
name: project-discovery
description: Use when the user wants the full picture of an existing project (architecture, modules, data model, APIs, conventions, risks), or a new project must be learned before any work. Splits the repo by area, runs read-only scouts in parallel, and merges their briefs into projects/<name>/profile.md.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Project discovery (multi-agent)

Use when the project has code and the brain has little or no profile for it. For a single question, use minimal-context instead.

## Steps
1. Check `projects/<name>/profile.md` and `state.md`. If they are recent, update only the areas that changed.
2. Split the repo by area, not by file. Typical areas: frontend, backend and API, data model and migrations, infra and CI, tests, docs and config. Use at most 6 areas.
3. Show the split and the model for each scout to the user. Wait for a yes, unless the user already asked for multi-agent discovery.
4. Spawn one `co-context-scout` per area, all in one message so they run in parallel. Give each one its paths, its questions and the output format below.
5. Each scout returns at most 300 words:
   - Purpose (one line)
   - Entry points (file:line)
   - Key modules and their dependencies
   - Data shapes or endpoints (names only)
   - Conventions, with one example file
   - Risks, gaps, and what it did not read
6. Merge in the main session. Resolve conflicts between scouts and drop claims without evidence.
7. Check three claims yourself with a short read. Save the result as `projects/<name>/profile.md`: stack, run, test and build commands, areas, conventions, risks. Mark unverified items as ASSUMPTION.

## Rules
- Scouts are read-only. They never write files, never run builds, never paste whole files into their reports.
- Cheap with low effort is enough for each scout. The main model does the merge.
- One scout per area costs less than one large model reading the whole repo.
