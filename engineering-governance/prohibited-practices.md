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
| TST-001 | R | All | Tests | Committing focused or skipped tests (`.only`, `.skip`, `xit`, `fit`) | Hides failing coverage; broken code can merge | Fix or remove the test; state the reason in the commit message | auto (`jest/no-focused-tests`, `mocha/no-exclusive-tests`) | Proposed |
| GIT-001 | M | All | Git | Force-pushing to a protected branch | Rewrites shared history and can lose others' work | Push a new commit, or revert | partial (branch protection rules) | Proposed |
| GIT-002 | M | All | Git | Committing `.env` files, keys or credentials | Secret exposure; stays in history after deletion | Add to `.gitignore`; rotate the secret if it was committed | partial (secret scanner in pre-commit) | Proposed |
| DOP-001 | R | Docker | Images | `latest` tag on a base image | Builds change without a code change | Pin a version or digest | auto (`hadolint` DL3007) | Proposed |
| DOP-002 | M | Docker | Runtime | Container runs as root without a reason | Raises the impact of a compromise | Set a non-root `USER` | auto (`hadolint` DL3002) | Proposed |
| DOP-003 | M | CI | Secrets | Printing secret variables in CI logs | Secret exposure | Use masked secret variables; never echo them | manual | Proposed |
| NOD-001 | M | Node | Code | `eval` or `new Function` on input that is not a constant | Code injection | Parse data as JSON; use a fixed dispatch table | auto (ESLint `no-eval`, `no-new-func`) | Proposed |
| NOD-002 | R | Node | Async | Floating promise in a request path | Errors are lost; unhandled rejections can crash the process | `await` the promise or handle its rejection | auto (`typescript-eslint` `no-floating-promises`) | Proposed |
| NET-001 | R | .NET | Async | Blocking on async code with `.Result` or `.Wait()` | Deadlocks in UI and older ASP.NET contexts | `await` all the way up | auto (`Microsoft.VisualStudio.Threading` VSTHRD002) | Proposed |
| NET-002 | R | .NET | Async | `async void` outside event handlers | The caller cannot catch the exception | Return `Task` | auto (VSTHRD100) | Proposed |
| PY-001 | M | Python | Security | `pickle.load` on data from outside the system | Arbitrary code execution | Use JSON or a schema-checked format | auto (`bandit` B301) | Proposed |
| PY-002 | R | Python | Errors | Bare `except:` | Hides errors, including `KeyboardInterrupt` | Catch a specific exception type | auto (`ruff` E722) | Proposed |

## Adding a rule

Use `rule-tiers.md` for the ID and required fields. A rule without a reason is not accepted.
