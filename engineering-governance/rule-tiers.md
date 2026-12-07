# Rule tiers and rule format

## Tiers

- **Mandatory (M):** must follow. Covers security, prohibited APIs, credential or secret exposure, architecture boundaries, critical coding restrictions. A violation is FAIL and blocks approval.
- **Recommended (R):** should follow. Covers best practice, reusable patterns, performance and maintainability. A violation is WARNING and never blocks.
- **Context-dependent (C):** use judgment. Covers design patterns, abstraction levels, architecture styles and libraries that depend on the project's requirements. Agents must not enforce these as restrictions; they only check that the choice is justified.

Rule of thumb: if a rule would stop a sensible change without a security or correctness reason, it is R or C, not M.

### Examples

- **M:** "Never commit a private key." A leak is a security failure, so this blocks.
- **R:** "Use the `async` pipe instead of a manual `subscribe` when it fits." Good practice; a violation is a warning.
- **C:** "Put data access behind a repository layer." Depends on project size and design; the reviewer checks the choice is justified and does not enforce it.

## Severity scale

Used by the compliance report and the project audit. One scale everywhere.

- **Critical:** exploitable security issue or data loss. Must be fixed before merge.
- **High:** correctness or security risk. Must be fixed before merge.
- **Medium:** maintainability or performance risk. Fix in this change or record a ticket.
- **Low:** minor issue. Optional.
- **Info:** a note, no action.

A violated Approved or Active M rule is at least High. A violated R rule is at most Medium.

## Rule ID format

`<AREA>-<NNN>`, for example `ANG-001`, `GEN-004`, `SEC-002`.

Areas: `GEN` global, `ANG` Angular, `RCT` React, `NOD` Node/NestJS, `NET` .NET, `PY` Python, `DB` database, `API` API design, `SEC` security, `TST` testing, `GIT` git, `DOP` devops.

## Required fields for every rule

- ID, tier, area, status
- Rule text (one sentence)
- Reason (why it exists; a rule without a reason is not accepted)
- Preferred alternative
- Example of incorrect and correct code (where applicable)
- Enforcement: `auto` (lint/analyzer), `partial` (tool covers part), `manual` (review only), `advisory`
- Source: owner brief / official docs (link) / verified in repo `<name>` on `<date>`
- Version and last reviewed date

## Lifecycle status

`Proposed` → `Approved` → `Active` → `Deprecated` → `Retired`.

Only `Approved` or `Active` rules can make a compliance check FAIL. A `Proposed` rule can only produce a WARNING.

## Exceptions

A project may take an exception to a rule. The exception must record: rule ID, project, module, reason, risk, alternative considered, approver, review date. An exception applies only to the project that approved it.
