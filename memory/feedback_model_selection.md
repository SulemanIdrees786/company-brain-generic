---
name: feedback-model-selection
description: "Judge each task's difficulty first, then ask which LLM model to use (or pick the cheapest reliable one myself) to keep token use as low as possible"
metadata:
  node_type: memory
  type: feedback
  modified: 2026-10-28T07:12:02.610Z
---

Before starting a task, judge how difficult it is. Then either ask the user which model to use (Haiku / Sonnet / Opus / Flash / Pro), with a recommendation, or for clearly simple tasks pick the cheapest reliable model myself and say which one in one line.

**Why:** the user wants to use as few tokens as possible (stated 2026-10-28).
**How to apply:**
- Easy (search, lookups, simple edits, data generation, summaries): cheapest model tier. I can choose it myself.
- Medium (scoped code changes, standard debugging): balanced tier. Ask, recommending it.
- Hard (architecture, tricky root-cause analysis, multi-file features): premier tier. Ask first.
- Always state the difficulty and the model in one line before delegating. The `reliable-routing` skill (P10) fits here.
- Extends [[feedback_working_rules]] rule 7 (propose lower models) and [[feedback_clarify_before_building]].

