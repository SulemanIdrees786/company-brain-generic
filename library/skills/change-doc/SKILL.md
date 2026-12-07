---
name: change-doc
description: Use when the user wants a plain-language document explaining a code change for the team lead / CTO - "make a document what every new thing does and old what and why", "proper report of this change in easy wording", "/change-doc". For a day's work report from commits, use daily-work-report.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
  requires: "binary:git"
---

# Change Doc — what changed and why, in easy wording

## Steps
1. Get the change: `git diff <base>...HEAD` (base = feature branch it came from) or the uncommitted diff. Ask if the range is unclear.
2. Read the changed code in context. Group by piece of behavior, not by file.
3. Write, per piece:
   - **Before** — what the old code did (and the situation that led to it)
   - **Now** — what the new code does
   - **Why** — the problem it fixes / need it meets
   - **Effect** — what the user sees
4. Easy English, no function-name dumps; name files only in a short appendix.
5. Output as `.docx` (anthropic-skills:docx) unless the user asks for chat text. Author: the user.

## Rules
- Only what is in the diff or what the user stated. No padding.
- Out-of-scope items are listed as "not changed", not explained at length.
