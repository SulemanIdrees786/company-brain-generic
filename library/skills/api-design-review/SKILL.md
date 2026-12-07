---
name: api-design-review
description: Review or design an HTTP API before it is built or changed - resource names, methods, status codes, pagination, error shape, versioning, idempotency and backward compatibility. Use when a backend developer adds or changes an endpoint, or the owner asks for an API review.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# API design review

Check the contract before the code. A published endpoint is hard to change.

## Checklist

1. **Resources and names:** nouns for resources, plural, lowercase, consistent with existing endpoints.
2. **Methods and status codes:** GET reads only; POST creates; PUT or PATCH updates; DELETE removes. Use 200, 201, 204, 400, 401, 403, 404, 409, 422 and 429 with their usual meaning.
3. **Error shape:** one format for all errors (rule API-001 in `engineering-governance/prohibited-practices.md`). No stack traces or SQL in responses (SEC-002).
4. **Pagination:** every list endpoint is paginated, with a maximum page size.
5. **Idempotency:** retried POSTs that create things accept an idempotency key, or are documented as not safe to retry.
6. **Auth:** every route states who may call it. Authorization is checked on the server for each request (SEC-004).
7. **Validation:** input is validated at the boundary, with a clear error for each field (SEC-003).
8. **Compatibility:** no removed fields, no changed meanings, no new required inputs without a version change.
9. **Documentation:** the contract is written before the code (method, path, request, response, errors).

## Output

A table of findings: check, endpoint, problem, fix, severity (scale in `rule-tiers.md`).

## Rules

- Review the contract, not the implementation.
- Changing an existing public endpoint is an L2 change and needs owner approval.
