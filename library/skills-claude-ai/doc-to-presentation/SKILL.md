---
name: doc-to-presentation
description: Step 1 of the project workflow (doc-to-presentation, presentation-to-tasks, tasks-to-tracker, tracker-to-import-csv, tracker-to-status-deck). Turn a project document (PDF, Word or Excel) into a briefing outline for the team, with each point traced to its page. Use when the owner asks to summarise a project document for the team or to make a briefing deck from it.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Document to presentation (step 1)

Input: a project document. Output: a briefing outline, one slide per topic, each point traced to a page or section.

## Steps

1. **Read the document in full,** or list the sections you did not read.
2. **Extract:** goals, scope, users, requirements, constraints, dates, open questions.
3. **Group** the points into 6 to 10 slides: context, goals, scope, requirements by area, constraints, risks, open questions, next steps.
4. **Trace each point:** `(source: section 3.2, page 7)`.
5. **Mark gaps:** anything the document does not say is listed under open questions, not filled in.

## Output

A numbered slide list. Each slide: title, 3 to 5 bullets, source trace. End with the open questions.

## Rules

- Do not add requirements the document does not contain.
- Keep the document's own terms. Do not rename features.
- Pass the output to `presentation-to-tasks` (step 2) only after the owner approves it.
