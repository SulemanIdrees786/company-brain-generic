---
name: third-party-integration
description: Build or review a connection to an external service (payments, email, storage, partner APIs, webhooks) so it survives timeouts, rate limits, retries and bad responses, and keeps its secrets safe. Use when a backend developer integrates an outside API or webhook, or the owner asks why an integration fails intermittently.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Third-party integration

The outside service will be slow, rate-limit you, and sometimes return something unexpected. Plan for each.

## Checklist

1. **Sandbox first:** build and test against the provider's test environment, with test keys.
2. **Secrets:** keys come from the environment or a secret store, never from source code or logs (SEC-001).
3. **Timeouts:** every outgoing call has a timeout.
4. **Retries:** retry only calls that are safe to repeat (idempotent), with exponential backoff and jitter. Use the provider's idempotency key where it has one.
5. **Rate limits:** respect the provider's limits; queue work instead of bursting.
6. **Circuit breaker:** after repeated failures, stop calling for a short time and report the outage.
7. **Webhooks:** verify the signature before doing anything, and handle duplicate deliveries.
8. **Responses:** validate the shape before using it. Unknown fields are ignored, missing required fields are an error.
9. **Logs:** record the request ID and status, never the full payload with personal or payment data.
10. **Fallback:** say what the user sees when the service is down.

## Output

A short design: calls, timeout, retry rule, idempotency, rate limit, failure behaviour, the secrets used (names only), and the test plan against the sandbox.

## Rules

- Live calls to a provider with real data are an external action: approval each time.
- Never store provider secrets in the repository or in the brain.
