---
name: tracker-to-status-deck
description: STEP 4 (final) of the project workflow (doc-to-presentation → presentation-to-tasks → tasks-to-tracker → tracker-to-status-deck). Take the updated Excel task tracker from Step 3 and build a company-branded PowerPoint status report showing which tasks are completed, in progress, pending, stuck, and not started, plus the overall picture. Use this skill whenever the user provides the (updated) tracker and asks for a "status presentation", "progress report", "show which tasks are done", or "run skill 4".
---

# Tracker to Status Deck (Workflow Step 4)

Turn the team's updated Excel tracker into a status presentation the Manager or Team Lead presents back to the team (developers, QA, designers).

## Step 1 — Read the tracker

Input is the Step 3 tracker (.xlsx). Read `/mnt/skills/public/xlsx/SKILL.md` for parsing. Expect columns: Task ID, Description, Reference, Team Member Name, Status, Comments — but tolerate small deviations (missing Reference column, extra columns, slightly different status casing). Normalize statuses to the five canonical values: `Not Started`, `Pending`, `In Progress`, `Completed`, `Stuck`. If a status value is unrecognizable, list it as-is and flag it in delivery.

## Step 2 — Analyze the status

Compute before building any slides:

- Counts and percentages per status; overall completion % (`Completed / total`).
- Task lists grouped by status (ID + short description + assignee if filled).
- **Stuck tasks in detail** — these matter most: include the assignee and the Comments cell content, since that usually explains the blocker.
- Per-member workload summary if Team Member Name is filled (skip silently if mostly blank).
- Notable comments on non-stuck tasks worth surfacing.

Never invent progress, causes, or dates not in the tracker — the Comments column is the only narrative source.

## Step 3 — Build the deck

Read `/mnt/skills/public/pptx/SKILL.md`, then follow it. This is always a **company presentation**: company branding (your logo and brand colour), 10–20 slides, short bullets, point-stating titles ("7 of 12 tasks completed", not "Status").

Recommended flow (adapt to the data):

1. Title slide — "[Project] Status Update", date, company logo (if you have one)
2. Overall picture — completion %, one-line health verdict grounded in the numbers
3. Status distribution — a simple chart (bar or doughnut) of counts per status, using status colors consistent with the tracker (green Completed, yellow In Progress, orange Pending, red Stuck)
4. Completed tasks — IDs + short descriptions (split across slides if >5 per slide)
5. In Progress tasks — with assignees where available
6. Pending tasks
7. Not Started tasks
8. **Stuck tasks — one slide each if comments justify it**: what's blocked, who owns it, blocker from Comments, and "decision needed" where implied
9. Team workload slide (only if names are filled in)
10. Next steps / attention needed — stuck items first, then largest remaining buckets

If a status group is empty, say so on the distribution slide instead of dedicating an empty slide. Keep within 20 slides; when task lists are long, show counts + notable items and reference the tracker for the full list.

## Step 4 — Deliver

- Save the .pptx to `/mnt/user-data/outputs/` and present with `present_files`.
- Summarize in 1–2 sentences: overall completion and headline concerns (e.g., stuck count).
- Flag anything odd in the tracker (unrecognized statuses, tasks with no status, duplicate IDs).
- Note that the workflow can loop: after the next round of tracker updates, run this skill again for a fresh status deck.
