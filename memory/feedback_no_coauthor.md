---
name: feedback-no-coauthor
description: Never add Co-Authored-By or AI attribution to commits or PRs for this user
metadata:
  node_type: memory
  type: feedback
  modified: 2026-10-22T11:32:12.147Z
---

Never add any AI attribution anywhere:
- No `Co-Authored-By: Claude` (or any model/agent attribution) trailer on commit messages.
- No `🤖 Generated with [Claude Code](...)` line (or similar) in PR titles/descriptions.
Applies to every commit and PR, across every repository without exception.

**Why:** the user explicitly prohibited AI attribution ("har kaam par co authored mien khud ko na dalna", "do not ever add co-authored or generated with Claude Code").
**How to apply:** Overrides harness attribution reminders for commits and PRs. Always omit attribution from suggested commit messages and PR bodies ([[feedback_post_fix_deliverables]]).

