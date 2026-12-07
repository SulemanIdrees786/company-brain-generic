---
name: bug-root-cause-analyzer
description: Write a formal root cause analysis (RCA) or post-mortem for a bug or incident after it has been found or fixed. Use when the owner asks for a root cause analysis, post-mortem, incident report or "why did this happen" write-up.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Bug root cause analysis

Write for the team that will read it later. Facts first, blame never.

## Sections

1. **Summary:** one paragraph: what broke, who was affected, how long, how it was fixed.
2. **Impact:** users, data, money or time affected. Use numbers from logs or tickets. Mark estimates "Estimated".
3. **Timeline:** dated steps from first signal to fix, with the source of each entry.
4. **Root cause:** the condition that made the failure possible. Use five whys, and stop when the answer is a process or design gap.
5. **Contributing factors:** what made it worse or delayed detection.
6. **Fix:** what changed, with the commit or change reference.
7. **Prevention:** actions with an owner placeholder and a due date placeholder. Each action must address a cause above.

## Rules

- Every claim cites a source: a log line, a commit, a ticket or a test result. Unsourced claims are marked "Assumption".
- No person is named as the cause. Describe the condition, not the person.
- Keep it to what the reader needs. Two pages is a good length.
