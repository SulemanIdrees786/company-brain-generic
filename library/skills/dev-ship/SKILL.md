---
name: dev-ship
description: Use when the user wants finished work shipped in a repo in one flow - "make branch from this and push", "commit each work separately and open PR", "/dev-ship", "create <name>-<your-suffix> from <branch> and open PR". For a single git action (stash, undo, one commit message), use dev-git-workflow.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:git; binary:gh"
---

# Ship — branch → commits → push → PR

Follows the conventions in `dev-git-workflow` (repos, branch naming, commit style, PR base). Each gate **stops and waits**.

## Steps
1. `git status` + `git branch --show-current` in the right repo; say which repo.
2. **GATE 1 — names:** confirm
   - base branch (the feature/team branch, not develop/development unless told)
   - new branch name (default `<base>-<your-suffix>`)
3. Create the branch from the base, carrying current changes (`git switch -c <new>`; stash/apply if switching base).
4. Split the changes by logical piece of work. Show the list:
   `1. fix(<module>): ... — files a, b`
   **GATE 2:** wait for OK on the split and messages.
5. Commit one by one. No `Co-Authored-By`, no Claude attribution.
6. **GATE 3:** "Push and open PR?" → wait.
7. Push, then `gh pr create -R <org>/<repo> --base <base> --head <new>`. Description, to the point: Problem / Root cause / Fix / How tested. No "Generated with Claude Code".
   `gh` logged out → give the compare URL from `dev-git-workflow`.
8. Return the PR link.

## Red flags
- Base = develop/development without being told
- One big commit when changes are separable
- Long PR description
