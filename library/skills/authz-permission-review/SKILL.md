---
name: authz-permission-review
description: Review authorization in a backend - who can read or change which object, object-level checks against ID guessing, tenant isolation, server-side role checks, token handling and audit logs. Use when a backend developer adds or changes an endpoint that reads or changes user data, or the owner asks for an access-control review.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Authorization and permission review

Deny by default. Check the object, not only the route.

## Checks

1. **Default:** every route requires an explicit permission. A route with no check is a finding.
2. **Object-level:** a user who can call `GET /orders` must still be unable to read another user's order by changing its ID (insecure direct object reference, IDOR).
3. **Tenant isolation:** every query on tenant data filters by tenant on the server, never by a value the client sends alone.
4. **Role checks on the server:** UI hiding is not a control (SEC-004).
5. **Tokens:** short expiry, rotation on logout or password change, no secrets in the token payload.
6. **Sensitive actions:** role changes, deletes, exports and payment actions write an audit record with who, what and when.
7. **Test matrix:** for each protected endpoint, a test for: no login, wrong role, right role on another tenant's object, right role on own object.

## Output

A table: endpoint, check, result (PASS, FAIL, NOT CHECKED), evidence (file:line), severity.

## Rules

- Authorization changes are L2 and need owner approval.
- Never log tokens, passwords or full personal data.
- A check you did not run is NOT CHECKED, never PASS.
