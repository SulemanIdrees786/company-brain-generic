---
name: bug-root-cause-analyzer
description: Produce a formal Root Cause Analysis (RCA) / post-mortem document for a bug or incident — after it has been found or fixed. Use this skill whenever the user says "root cause analysis", "RCA", "post-mortem", "incident report", "why did this bug happen", "analyze this bug for the team lead", or wants to document a production issue, regression, or outage — even casually. For LIVE debugging of an unresolved error, use the debugging-assistant skill instead; if the user is still hunting the bug, suggest that skill first, then offer this one to document it.
---

# Bug Root Cause Analyzer (RCA / Post-Mortem)

Turn a bug or incident into a professional RCA document that explains what happened, why it REALLY happened, and how the team prevents it from happening again. Blameless by design: analyze the process and the code, never blame a person.

## Step 1 — Collect the facts

Gather from the user (ask in ONE message for whatever is missing):
- What the bug was (symptom) and where it appeared (component/environment).
- When it was introduced, when it was detected, and when it was fixed (rough dates are fine).
- The fix that was applied (diff, commit, or description).
- Impact: which users/features/data were affected, and for how long.
- Relevant code, logs, or the original debugging conversation (read uploads from `/mnt/user-data/uploads/`).

If the code and fix are available, read them yourself — the RCA must be grounded in the actual change, not just the user's memory.

## Step 2 — Dig past the surface cause (5 Whys)

The first answer is almost never the root cause. Walk the chain explicitly:

- **Symptom** → what users/tests observed.
- **Direct (technical) cause** → the exact defective line/logic ("`active` flag not initialized on row creation").
- **5 Whys chain** → keep asking why until you hit a process or design cause, e.g.: why was it not initialized → why did no test catch it → why does that path have no test → why is there no test requirement for new form fields. Stop at a cause the team can actually act on.
- **Contributing factors** → things that made it likelier or slower to catch: missing validation, no code review on that path, unclear requirements, copy-pasted legacy code, time pressure.
- Distinguish clearly between **root cause** (fixing it prevents recurrence) and **trigger** (the input/event that exposed it).

Classify the root cause: Logic error · Missing validation · Design flaw · Configuration/environment · Dependency/third-party · Process gap (review/testing) · Requirements gap.

## Step 3 — Write the RCA document

```
# Root Cause Analysis — [short bug title]
Author: [name] · Date: [date] · Severity: Critical / High / Medium / Low · Status: Fixed / Mitigated / Open

## Summary
2–3 sentences a non-developer can understand: what broke, impact, current status.

## Timeline
- [date] Introduced (commit/PR if known)
- [date] Detected — how it was found (user report / QA / monitoring)
- [date] Fixed (commit/PR)

## Impact
Affected features, users, data. Duration of exposure. Data corrected or not.

## Technical Root Cause
The precise defect, with the code-level explanation and file/component names.
Include the 5 Whys chain as a short indented list.

## Contributing Factors
Bulleted, process-level, blameless.

## The Fix
What was changed and why it addresses the root cause (not just the symptom).

## Prevention Actions
| # | Action | Type (test / validation / process / monitoring) | Owner | Status |
Concrete and checkable: "Add regression test for row activation payload", not "be more careful".

## Lessons Learned
1–3 short takeaways worth sharing at standup.
```

Rules:
- Every claim grounded in the provided evidence; mark inferences as "likely" and say what would confirm them.
- Prevention actions must be realistic for a small team — 2 to 5 items, not a wishlist.
- Recommend at least one **regression test** (offer to write it via the `unit-test-writer` skill).
- **ISO 27001**: no secrets, credentials, customer personal data, or internal IPs in the document — redact with placeholders. If the bug WAS a security vulnerability, keep exploit details out of the shareable doc, state that it was remediated and escalated, and note it may need recording in the company's security incident log.

## Step 4 — Deliver

- Short RCA (routine bug): output as markdown in chat.
- Formal RCA (production incident, or user asks for a document): read `/mnt/skills/public/docx/SKILL.md` and produce a Word document — company heading style (brand blue #300FD9), same structure — saved to `/mnt/user-data/outputs/` as `RCA-YYYY-MM-DD-[slug].docx` and presented.
- Close by offering the follow-ups: write the regression test (unit-test-writer) and mention the incident in today's tracker row (ai-daily-report-generator).
