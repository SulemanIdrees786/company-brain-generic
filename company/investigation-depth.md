# Investigation depth

How far to look into a problem. Go only as deep as the evidence needs. Each level must produce a finding before you go to the next.

| Level | Look at | Output | Stop when |
|---|---|---|---|
| D0 | The symptom: the exact error or wrong behaviour | Steps or command that reproduce it | Cannot reproduce: report and ask for the input |
| D1 | The failing point: the line, test or log entry where it fails | Verified location | The cause is evident and verified |
| D2 | The direct path: callers and callees of D1, one hop each way; the inputs passed | Path with file:line | The cause is found |
| D3 | The module: its contract, the data it reads and writes, its tests, recent changes to it | Contract and data notes | The cause is found |
| D4 | The system: configuration, environment variables, dependency versions, other services, infrastructure | Environment differences | Only after D1 to D3 are exhausted |
| D5 | History and outside sources: when the behaviour changed (`git log`, bisect), vendor status and docs | Date of change and the change that caused it | Only when D1 to D4 do not explain the change |

## Rules

1. **Never skip ahead.** Do not look at D4 or D5 before D1 is verified.
2. **Go back up** when the evidence at the current level contradicts your hypothesis.
3. **Stop and report** when D5 is reached without a cause. Say which levels were checked and what is still unknown.
4. **Severity sets the pace, not the order.** For Critical issues (data loss, security, outage) keep the order, but give an interim report at D2 at the latest.
5. **Cosmetic issues** stop at D1.
6. **State the level** in every report: "Cause found at D2" or "Not found after D5".

## Where this is used

- `co-investigation-lead` (agent): runs the levels in order and records each one.
- `co-evidence-checker` (agent): checks that each claim in a report has evidence at its stated level.
- Mod `repro-first-guard`: warns when source is edited before any test or run (D0 before changing code).
- Mod `search-budget-guard`: warns after 20 reads and searches with no edit (a sign of drifting past the needed level).
