---
name: feedback-enforced-gates
description: Enforced stage gates (AI-DLC style) - stop at each stage of a task and wait for explicit approval before moving to the next
metadata:
  node_type: memory
  type: feedback
  modified: 2026-10-28T07:53:56.721Z
---

For multi-step engineering tasks, work in stages and pause at a gate after each one:
1. **Understand / Requirements:** Restate problem and open questions → wait.
2. **Plan / Design:** Approach, files to touch, risks → wait.
3. **Implement:** Execute only approved plan → show what changed → wait.
4. **Verify:** Run tests/build/browser check, show evidence → wait before commit/PR.

Gate rules:
- Only an explicit "yes / go / ok / proceed" opens a gate. Silence or side questions do not.
- One approval opens one gate, not the entire task.
- If scope changes mid-stage, return to the plan gate.
- End each stage with one clear line: `Gate N: <stage> done — approve to continue?`

**Why:** Enforces disciplined delivery without runaway autonomous assumptions.
**How to apply:** Every coding, bug fix, or feature task. Stricter form of rule 6 in [[feedback_working_rules]]; pairs with [[feedback_findings_first_ask]] and [[feedback_clarify_before_building]].

