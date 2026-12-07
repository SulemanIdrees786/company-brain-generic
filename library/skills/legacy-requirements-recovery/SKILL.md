---
name: legacy-requirements-recovery
description: Recover the requirements of an old system from its code, database, routes, scheduled jobs, tests and documents when no current specification exists. Use when the owner asks what an old system does, needs a requirements document for legacy software, or must replace or migrate it.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Legacy requirements recovery

Read-only. The system's behaviour is what it does, not what the old documents say. Record both and show where they differ.

## Steps

1. **Inventory the system:** entry points, routes or screens, scheduled jobs, database tables, external integrations, tests, documents.
2. **Write one requirement per behaviour:** "The system does X when Y", with the evidence (file:line, test name, or screen).
3. **Mark confidence:**
   - **Verified:** a test or a running check shows it.
   - **Read:** seen in code, not tested.
   - **Inferred:** deduced from names or data; needs the owner to confirm.
4. **Extract business rules** hidden in code: validation limits, status transitions, calculations, permission checks, deadlines.
5. **List contradictions** between code and documents, and between tests and code.
6. **List questions** for the owner, one per gap.

## Output

Numbered lists: FR (functional), NFR (non-functional), BR (business rules), each with ID, text, evidence and confidence. Then contradictions, then questions.

## Rules

- No requirement without evidence.
- Bugs found are listed separately, not fixed.
- Do not change code while recovering requirements.
