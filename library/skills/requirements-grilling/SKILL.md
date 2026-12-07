---
name: requirements-grilling
description: Use before building a feature whose requirement is vague or has no acceptance criteria - ask the owner pointed questions one at a time until the requirement is specific and testable. Triggers on "build X" with no detail, "make it better", "add a feature for", or any new scope with open questions.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Requirements grilling

Goal: a requirement the owner can approve and a test can check. Ask until it is.

1. **Restate** the request in one sentence, in your words.
2. **List the unknowns.** Who uses it, what triggers it, what "done" looks like, what must not change, what data it touches, what happens on failure.
3. **Ask one question at a time**, the most important first. Give options where you can (A/B/C) with a recommendation.
4. **Stop** when each open item is answered, or the owner says "use your judgement" (then record the assumption).
5. **Write the result:** requirement, acceptance criteria (testable, numbered), assumptions, out of scope. Wait for approval.

## Rules

- Separate what the owner said from what you assumed. Label assumptions.
- Do not ask questions the code already answers. Check the project snapshot first (`company/project-visibility.md`).
- If two answers conflict, write a DECISION REQUIRED block (format in `company/permission-policy.md`).
- No code until the owner approves the requirement (Plan gate, ADR-0012).
