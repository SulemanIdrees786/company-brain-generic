---
name: background-jobs-design
description: Design or review background jobs, queues and scheduled tasks - idempotency, retries with backoff, dead-letter handling, ordering, payload size and monitoring. Use when a backend developer adds a job, worker, queue consumer or cron task, or the owner asks why jobs are failing or duplicated.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Background jobs design

A job runs more than once in real life: after a crash, a timeout or a retry. Design for that.

## Checklist

1. **Idempotent:** running the same job twice gives the same result. Use a unique key per unit of work.
2. **Retries:** exponential backoff with a maximum attempt count. Only retry errors that can succeed later.
3. **Dead letters:** after the last attempt, the job goes to a separate queue or table with the error, and someone is told.
4. **Ordering:** state whether order matters. If it does, use one consumer per key, or check state before acting.
5. **Payload:** small. Pass an ID and load the data inside the job, so a stale payload is not used.
6. **Timeouts:** every job has a time limit, and a long job is split into smaller jobs.
7. **Monitoring:** queue depth, age of the oldest job, failure count, and an alert when they cross a limit.
8. **Scheduled jobs:** only one instance runs at a time; a missed run is handled on the next run.

## Output

A short design: job name, trigger, idempotency key, retry policy, dead-letter route, timeout, metrics, and the open risks.

## Rules

- Do not put secrets in job payloads or logs.
- A job that changes money or permissions needs a test that runs it twice.
