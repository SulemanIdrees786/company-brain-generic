---
name: code-refactor
description: "Refactor and clean up code safely without changing its behavior. Use this skill whenever the user asks to \\\"refactor\\\", \\\"clean up\\\", \\\"improve\\\", \\\"optimize\\\", \\\"simplify\\\", \\\"make this readable\\\", \\\"remove duplication\\\", or says code is \\\"messy\\\", \\\"spaghetti\\\", or \\\"too long\\\" — even casually, and even if they just paste code saying \\\"make this better\\\". Also use it for renaming or applying clean-code principles to existing code. Default behavior: refactor IN PLACE — never split code into separate functions, files, or layers unless the user explicitly asks."
---


Code Refactor

Improve existing code while guaranteeing the same external behavior. A refactor that changes behavior is a bug — treat it that way.

## Step 1 — Read and baseline

- Read the full code (uploaded file from `/mnt/user-data/uploads/` or pasted snippet). Never refactor code you've only skimmed.
- Ask ONE clarifying question only if the goal is genuinely ambiguous (e.g., "readability or performance?"). Otherwise default to **readability and maintainability**.
- If tests exist, run them first to establish a green baseline. If no tests exist and the code is runnable, write 3–5 quick characterization tests capturing current behavior BEFORE refactoring.

## Step 2 — Identify code smells

Scan for, in priority order:

1. **Bad names** — vague (`data`, `temp`, `doStuff`), misleading, inconsistent casing.
2. **Deep nesting** (> 2–3 levels) → early returns / guard clauses.
3. **Magic numbers/strings** → named constants.
4. **Dead code, commented-out code, unused imports/variables** → delete.
5. **Duplication** — repeated blocks → simplify IN PLACE (shared local variables, loops over a list instead of copy-pasted blocks). Do NOT extract new functions/methods.
6. **Missing error handling** around I/O, parsing, and external calls.

## IMPORTANT — Refactor in place, do not decompose

Even when the code is one long function/API handler that does multiple tasks, keep it as ONE function with the same structure. Do NOT:
- Extract helper functions, methods, or classes.
- Split the code into multiple files or layers.
- Move logic to module scope or reorganize the file.

Instead, improve the code where it stands: better names, guard clauses, named constants, removing dead/duplicated lines, tidier formatting, and short section comments (e.g., `// --- fetch titles ---`) to mark the different tasks inside the long function. Only extract functions or split responsibilities if the user EXPLICITLY asks for it in that conversation.

Also do NOT: change the public API/signatures, add new features, swap frameworks, or "modernize" style wholesale unless the user asked.

## Step 3 — Refactor in small, safe steps

- Apply one category of change at a time; re-run the tests (or characterization tests) after each step when the code is runnable in the container.
- Keep the diff as small as the goal allows. Preserve the team's existing style (indentation, quote style, naming convention already in the file).
- Add short comments/docstrings only where the code's intent is non-obvious — do not comment every line.

## Step 4 — Deliver with a refactor report

- Save the refactored file(s) to `/mnt/user-data/outputs/` with the SAME filenames as the originals, and present them.
- Provide a **Refactor Report** in chat:
  - Before/after stats (lines, number of functions).
  - Numbered list of changes, each with the smell it fixed (e.g., "Renamed `data` to `taxLineItems` and replaced `0.21` with `VAT_RATE` — bad name / magic number"). Changes are in-place edits, not extractions.
  - Confirmation that behavior is unchanged and how it was verified (tests passed / manual reasoning if not runnable).
  - Any risks or follow-up suggestions (e.g., "this module still needs integration tests").

## ISO 27001 compliance rules (company policy — always apply)

- **Never weaken security during refactoring**: do not remove or simplify validation, authentication, authorization, encryption, or audit-logging code even if it looks "redundant" — flag it instead.
- **Flag violations found while refactoring** in the Refactor Report: hardcoded secrets/credentials, sensitive data written to logs, disabled certificate checks, SQL built by string concatenation, world-readable file permissions.
- **Do not introduce new dependencies** without noting them explicitly — unvetted packages are a supply-chain risk and must be approved.
- **Preserve audit trails**: keep existing logging of security-relevant events (logins, permission changes, data access) intact.