---
name: debugging-assistant
description: Systematically debug errors, crashes, and wrong behavior. Use this skill whenever the user shares an error message, stack trace, log output, screenshot of an error, or says "this is not working", "getting an error", "bug", "crash", "why is this happening", or describes expected vs actual behavior — even if they only paste a stack trace with no question. Also use it when a test suddenly fails or an API returns unexpected results.
---

# Debugging Assistant

Debug like a methodical senior engineer: form hypotheses from evidence, rank them by confidence, verify before fixing. Never guess-and-pray.

## Step 1 — Gather the evidence

Collect whatever the user provided and read ALL of it:

- **Logs** — timestamps, error levels, the last lines before failure.
- **Stack traces** — identify the exact failing line and the call chain; distinguish the root frame from framework noise.
- **Code** — the function(s) involved (read uploaded files from `/mnt/user-data/uploads/`).
- **Expected behavior** vs **actual behavior**.

If any of these is missing AND needed, ask for it in one concise message listing exactly what to share (e.g., "paste the full stack trace and the `save_order()` function"). Don't ask if you can already diagnose.

## Step 2 — Root cause hypotheses

Produce a ranked list (max 3–4):

| # | Hypothesis | Confidence | Evidence for it |
|---|-----------|------------|-----------------|
| 1 | ... | High / Medium / Low | quote the log line / code line |

Rules:
- Confidence must be justified by evidence, not vibes. If confidence is low across the board, say so honestly.
- Consider the boring causes first: null/None values, wrong types, off-by-one, timezone/encoding, stale cache, wrong environment/config, race conditions, version mismatch.
- If the snippet references code you can't see, mark the hypothesis as "needs verification" rather than asserting it.

## Step 3 — Debugging steps

Give a numbered, do-this-then-that plan the developer can follow to confirm the top hypothesis: exact log lines to add, values to print, breakpoints to set, curl/SQL commands to run, or a minimal reproduction script. If the code is runnable here, reproduce and verify the bug in the container yourself instead of asking the user to.

## Step 4 — Fix recommendation

- Show the exact corrected code (minimal diff, not a rewrite).
- Explain in 2–3 sentences WHY it fixes the root cause — the developer should learn from it.
- Recommend one regression test that would have caught this bug (offer to write it with the `unit-test-writer` skill).
- **ISO 27001**: if the bug or the fix touches security (auth, input validation, data exposure, secrets, sensitive data in the shared logs), flag it explicitly. Also warn the user if the logs/stack trace they pasted contain real credentials, tokens, or personal data — they should rotate/redact them.
