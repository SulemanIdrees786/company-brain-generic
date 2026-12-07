---
name: prompt-improver
description: Rewrite a prompt so it works reliably for a team using Claude. Use when the owner says improve this prompt, make it better, or asks why Claude gives inconsistent answers to a prompt.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Prompt improver

## Structure of a reliable prompt

1. **Role and goal:** one sentence on who the model is and what it must produce.
2. **Context:** only the facts the model needs. No filler.
3. **Task:** the exact steps, in order.
4. **Constraints:** what to avoid, limits, and what to do when information is missing.
5. **Output format:** the exact shape, with a short example if it helps.

## Steps

1. Read the prompt and name what is vague: missing format, undefined terms, unstated limits.
2. Rewrite using the structure above. Keep the owner's intent.
3. Explain each change in one line, so the owner can keep or reject it.
4. Give one test input and the expected output shape.

## Rules

- Do not make the prompt longer without a reason.
- Do not add instructions the owner did not want.
- If the problem is the task itself and not the wording, say so.
