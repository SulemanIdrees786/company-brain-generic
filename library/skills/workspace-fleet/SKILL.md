---
name: workspace-fleet
description: Use when several independent tasks should run in parallel, each in its own git worktree and branch - plan the workspaces, get the owner's approval, let each task work in its own folder, then review every branch before any merge. Triggers on "run these in parallel", "a separate branch for each", "one workspace per task".
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Workspace fleet

Parallel work with separate folders and branches. Different from `parallel-code-work`, which splits one checkout by file ownership.

## 1. Plan

- List the tasks. Check that no two tasks change the same file. If they do, run them in sequence.
- Propose one worktree and one branch per task, with names and base branch.
- Maximum 4 workspaces at once.

## 2. Approve

Creating a worktree or branch is L2. The owner approves the whole list once (`company/permission-policy.md`).

## 3. Work

- Each task works only in its own worktree folder, with its own tests.
- A task does not touch another task's folder.

## 4. Integrate

- Review each branch's diff with `co-reviewer` before any merge.
- Merging to a protected branch is L3: ask every time.
- Removing a worktree with uncommitted changes is L3: ask first.

## 5. Report

A table: task, branch, status, tests run (with counts), open issues.

## Rules

- Never run two tasks in one folder.
- A failed task stays on its branch. Report it; do not merge it.
