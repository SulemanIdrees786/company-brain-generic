---
name: code-refactor
description: Refactor or clean up code without changing its behaviour. Use when the owner asks to refactor, clean up, tidy, restructure or reduce duplication in code, and the expected behaviour must stay the same.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Code refactor

Behaviour stays the same. If it must change, that is a separate change.

## Steps

1. **Confirm the safety net.** Find the tests that cover the code. If there are none, write characterization tests first and show they pass on the current code.
2. **Plan small steps.** One kind of change at a time: rename, extract, move, delete dead code. List them before editing.
3. **Edit one step.** Run the tests after each step.
4. **Check the public surface.** Exported names, API responses, config keys and database fields do not change unless the owner approved it.
5. **Report.** Steps done, test counts before and after, anything left as a follow-up.

## Rules

- No new features, no formatting sweeps across unrelated files.
- A change that alters behaviour is stopped and reported, not merged into the refactor.
- Approval is needed before editing files (L2 in `company/permission-policy.md`).
