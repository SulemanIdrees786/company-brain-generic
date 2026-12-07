---
name: dev-git-workflow
description: Use when working with git in the repos (frontend, backend) - stash / unstash, "make a branch from this", commit message for staged changes, "commit each work separately", push, "open PR", PR description, undo commit, discard changes, revert only the last change.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Git Workflow

## Repos
- Frontend repo: `<frontend-repo>`, main base `<frontend-base-branch>`
- Backend repo: `<backend-repo>`, main base `<backend-base-branch>`
- Always state which repo a command ran in; run `git status` first.

## Conventions
- **Personal branch** = `<feature-branch>-<your-suffix>` (e.g. `my-feature-<your-suffix>`), created from the feature/team branch, NOT from develop/development unless told.
- **Commits**: Conventional Commits, scope = module: `fix(<module>): ...`, `feat(<module>): ...`. Subject says user-visible effect. Use anthropic-skills:commit-message-generator for wording.
- **Never** add `Co-Authored-By` or any Claude attribution — commits or PRs.
- "commit one by one / each work different" → split by logical change with `git add -p` / per-file, one commit each, show the list before committing.
- **PR base** = the feature/team branch the personal branch came from. Ask if unclear. "not with develop" means pick the feature branch.
- PR description: Problem / Root cause / Fix / How tested. Short.

## Quick reference
| User says | Do |
|-----------|----|
| "stash krdo" | `git stash push -u -m "<what>"` |
| "unstash" | `git stash list` → `git stash pop` (confirm which if >1) |
| "undo commit" | `git reset --soft HEAD~1` (keeps changes) |
| "discard changes" | Show `git status` + diff stat, confirm, then `git restore .` / `git clean` only for listed files |
| "revert only the last work" | Undo only the files/hunks from the latest change, not the whole tree |
| "open PR" | `gh pr create -R <org>/<repo> --base <feature-branch> --head <branch>` |

## Gotchas
- `gh` may be logged out → tell user to run `gh auth login`, or give the GitHub compare URL instead: `https://github.com/<org>/<repo>/compare/<base>...<head>?expand=1`
- Push, force-push, PR creation and discarding work are outward-facing/destructive: confirm first unless the user just asked for exactly that.
