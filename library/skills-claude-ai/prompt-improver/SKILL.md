---
name: prompt-improver
description: Rewrite and optimize a prompt so it works reliably for the whole team on Claude. Use this skill whenever the user says "improve this prompt", "make this prompt better", "why is Claude giving bad output for this", "optimize my prompt", or shares a prompt they use repeatedly and want to standardize for team-wide reuse — even if they just paste a prompt and say "fix this".
---

# Prompt Improver

Turn a rough personal prompt into a precise, reusable, team-standard prompt optimized for Claude. Preserve the author's intent exactly — improve the vehicle, not the destination.

## Step 1 — Understand the original

- Identify: the task, the intended output, the implicit assumptions, and where it's ambiguous (words like "good", "clean", "better", "some" with no definition).
- If the intent itself is unclear (not just the wording), ask ONE question rather than guessing.

## Step 2 — Rewrite the prompt

Apply these improvements:

1. **Remove ambiguity** — replace vague words with measurable requirements ("short" → "max 150 words"; "clean code" → the specific rules meant).
2. **Add constraints** — output format, length, language/framework, what to include AND what to exclude, edge-case behavior.
3. **Add structure** — role/context line, numbered instructions, explicit output template (use headings or XML-style tags like `<code>`, `<explanation>` when the output will be parsed or copy-pasted).
4. **Make it reusable** — replace one-off specifics with clearly marked placeholders: `[PASTE CODE HERE]`, `[TASK ID]`, `[FRAMEWORK]`. A teammate should be able to use it without editing anything except placeholders.
5. **Optimize for Claude** — put context/data before the instruction, state the output format explicitly at the end, ask for step-by-step reasoning only when the task benefits from it, and include one small example of desired output for format-sensitive tasks.
6. **Preserve intent** — never add requirements the author didn't want; never change the goal.
7. **ISO 27001** — if the prompt template would push users to paste secrets, credentials, or customer personal data into it, add an explicit line in the prompt like "Replace real credentials and customer data with placeholders before pasting."

## Step 3 — Deliver

Return exactly two sections:

**Improved Prompt** — in a code block, ready to copy-paste or save as a team skill.

**Why it's better** — a short bullet list mapping each change to the problem it fixes (e.g., "Added output template → responses were inconsistent between runs"). Max 6 bullets.

If the prompt is something the team will use repeatedly, add one closing line suggesting it be converted into a proper skill (offer to do it with the skill-creator).
