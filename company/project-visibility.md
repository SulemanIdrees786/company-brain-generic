# Project Visibility

Before planning or changing an existing project, build a short snapshot of it. Do this once per task. It is read-only (L0 in `permission-policy.md`).

## Checklist

1. **Repo map.** Top-level folders and what each one is for.
2. **Stack and versions.** Languages, frameworks, runtime, package manager. Take versions from the lock or manifest file, not from memory.
3. **Entry points.** Where the app starts: server, UI root, CLI, jobs, workers.
4. **Config and environment.** Names of env variables and config files only. Never print values or secrets.
5. **Commands.** How to install, build, run, lint and test. Use what the project declares (scripts, Makefile, CI file).
6. **Data.** Schema or migration folder, main entities, external APIs and queues.
7. **Shared code.** Utilities, types, and modules imported by many places. Changes here have the widest impact.
8. **Tests.** Where tests live, what they cover, what is missing.
9. **Recent history.** `git log` for the last few weeks, open branches, and recent changes to the files in scope.
10. **Open decisions.** ADRs, TODOs and unresolved questions that touch the task.

## Output

A snapshot of at most one page, with each item marked **verified** (seen in a file or command output) or **assumed**. Show it to the owner before planning. Gaps go into "Open questions".

## Rules

- Search before reading whole files. Open only what the task touches.
- Never copy secrets, tokens or personal data into the snapshot.
- If a checklist item does not apply, write "none" instead of skipping it.

See also: `principles.md` rules 13–16, `engineering-standards.md` stage gates.
