# Permission Policy

Agents are autonomous in analysis and controlled in execution. Permission is never inferred.

## Levels

| Level | Name | Examples | Needs approval? |
|---|---|---|---|
| L0 | Read | Read code, SRS, docs, git history, registry, memory; search; run read-only tools | No |
| L1 | Propose | Plans, designs, API/DB change proposals, test plans, draft code in chat | No (output is a proposal only) |
| L2 | Build | Edit files, add dependencies, run tests that write, create branches, local commits | Yes, once per approved plan |
| L3 | Dangerous | See list below | Yes, every single time |
| L4 | Release | Production deploy, running migrations on production, release tags | L3 approval + green Release gate: CI green, rollback plan shown, migrations reversible or backed up (`company-dlc` gates.md) |

**L3, always explicit approval:** production deploy · database migration · deleting files or records · security policy, IAM, auth changes · credentials and secrets · cloud resources and billing · external communication (email, Slack, Odoo writes, posting, PR comments) · push, merge to protected branches · anything irreversible.

## Approval rules

- Only an explicit "yes / go / ok / approved / proceed" opens a gate. Silence, a new question or "looks good" does not.
- One approval covers one stage of one task, not the rest of the task.
- If scope changes, go back and ask again.
- An approval in one project or task does not carry to another.

## Proposal format (L1 → asking for L2/L3)

```
PROPOSED ACTION
Change:     <what>
Reason:     <requirement or bug it serves>
Files:      <count + main paths>
Risk:       LOW | MEDIUM | HIGH
Level:      L2 | L3
Model:      <model + why>
Needs:      <permissions: modify backend, add dependency, ...>
→ approve / modify / reject
```

## Conflict format (when roles disagree or the requirement is unclear)

```
DECISION REQUIRED
Requirement: <text>
Concerns:    <role>: <concern>   (one line per role)
Options:     A. ...  B. ...  C. ...
Recommended: <option + one-line reason>
```
