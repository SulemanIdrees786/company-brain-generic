# Prohibited practices registry

Status: all entries **Proposed**. Each must be checked against the audited repositories before it becomes Approved. Tier codes: M / R / C (see `rule-tiers.md`).

| Rule ID | Tier | Technology | Category | Prohibited practice | Reason | Preferred alternative | Enforcement | Status |
|---|---|---|---|---|---|---|---|---|
| ANG-001 | M | Angular | Styling | Using `::ng-deep` | Bypasses component style encapsulation; creates fragile styles | Component styles, CSS custom properties, shared design tokens | partial (stylelint / review) | Proposed |
| ANG-002 | R | Angular | RxJS | Manual `subscribe` in a component when `async` pipe or `toSignal` fits | Subscription leaks and cleanup bugs | `async` pipe or `toSignal` | manual | Proposed |
| ANG-003 | R | Angular | RxJS | Nested subscriptions | Hard to cancel and reason about | Flattening operators (`switchMap`, `concatMap`, `mergeMap`, `exhaustMap`) chosen by the business need | partial (lint) | Proposed |
| ANG-004 | M | Angular | Typing | `any` without a written justification | Removes type safety | Proper types or `unknown` with narrowing | auto (`no-explicit-any`) | Proposed |
| ANG-005 | R | Angular | Components | Business logic in templates | Hard to test and read | Move logic to a component method, service or signal | manual | Proposed |
| RCT-001 | M | React | Hooks | Calling hooks conditionally or inside loops | Breaks React's hook order rules | Move the condition inside the hook | auto (`rules-of-hooks`) | Proposed |
| RCT-002 | R | React | Hooks | `useEffect` for values that can be derived during render | Extra renders and stale state | Compute during render | manual | Proposed |
| RCT-003 | R | React | Lists | Array index as `key` when stable IDs exist | Wrong reuse of state on reorder | Stable ID from the data | auto (`react/no-array-index-key`) | Proposed |
| SEC-001 | M | All | Secrets | Hardcoded credentials, tokens or keys in source | Secret exposure | Environment variables or secret store | auto (secret scanner) | Proposed |
| SEC-002 | M | All | Errors | Returning internal stack traces or SQL errors to clients | Information disclosure | Generic error message plus correlation ID; details in logs | manual | Proposed |
| SEC-003 | M | All | Input | Unvalidated external input reaching business logic or SQL | Injection and data corruption | Validation at the boundary; parameterised queries | partial (Semgrep) | Proposed |
| SEC-004 | M | All | Auth | Trusting client-side checks for authorization | Bypassable | Server-side authorization on every request | manual | Proposed |
| SEC-005 | M | All | Passwords | Storing passwords in plain text or with a fast unsalted hash | Credential theft | Adaptive hash (bcrypt, argon2, scrypt) | manual | Proposed |
| GEN-001 | M | All | Errors | Empty `catch` blocks or swallowed errors | Silent failures | Handle, rethrow or log with context | auto (`no-empty`, analyzer) | Proposed |
| GEN-002 | R | All | Code | Dead code and unused imports | Noise and hidden coupling | Remove | auto (TS `noUnusedLocals`, linter) | Proposed |
| GEN-003 | R | All | Code | Duplicate implementation of an existing shared utility | Drift between copies | Reuse the existing utility | manual | Proposed |
| DB-001 | M | SQL | Queries | `SELECT *` on public or hot paths | Overfetch; breaks on schema change | Explicit column list | partial (lint) | Proposed |
| DB-002 | M | SQL | Queries | Unparameterised dynamic SQL | Injection | Parameterised queries | partial (Semgrep) | Proposed |
| DB-003 | R | All ORM | Queries | N+1 queries in loops | Slow, many round trips | Eager loading or a batched query | manual | Proposed |
| API-001 | R | API | Responses | Inconsistent response or error shape across endpoints | Hard for clients | One shared response/error contract per project | manual | Proposed |

## Adding a rule

Use `rule-tiers.md` for the ID and required fields. A rule without a reason is not accepted.
