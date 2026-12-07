---
name: doc-to-presentation
description: STEP 1 of the project workflow (doc-to-presentation → presentation-to-tasks → tasks-to-tracker → tracker-to-status-deck). Analyze a project document (PDF, Word, or Excel) and turn its key points into a company-branded PowerPoint that a Manager or Team Lead presents to team members (developers, QA, designers). Use this skill whenever the user uploads a requirements doc, spec, proposal, plan, or brief and asks to "analyze the document", "make key points", "brief the team", "kick off the workflow", or "run skill 1" — even if they don't say "presentation" explicitly.
---

# Doc to Presentation (Workflow Step 1)

Turn a source document into a team briefing deck. The deck is presented by a Manager or Team Lead to team members (developers, QA, designers), and it later feeds Step 2 (`presentation-to-tasks`), so it must be both presentable AND traceable back to the source document.

## Step 1 — Read the source document

The input is a PDF, Word (.docx), or Excel (.xlsx/.csv) file. Read it fully before summarizing:

- PDF → read `/mnt/skills/public/pdf-reading/SKILL.md` and follow it.
- Word → read `/mnt/skills/public/docx/SKILL.md` for how to extract content.
- Excel/CSV → read `/mnt/skills/public/xlsx/SKILL.md` for how to parse it.
- If the file content is not in context, consult `/mnt/skills/public/file-reading/SKILL.md`.

If no document was uploaded, stop and ask for it — never invent content.

While reading, record **where** each important point lives (page number, heading/section, sheet name). Step 2 needs these references, so capture them as you go.

## Step 2 — Extract the key points

Analyze the document from the team's perspective. Pull out, where present:

- **Purpose & goals** — what this project/feature is and why it matters.
- **Scope** — what's in, what's explicitly out.
- **Key requirements / features** — the substance. Group by discipline where natural: development work, QA/testing concerns, design/UX items.
- **Timeline & milestones** — dates, phases, deadlines.
- **Dependencies, risks, open questions.**
- **Anything actionable** — these become tasks in Step 2, so make sure every actionable item from the document appears somewhere in the deck.

Skip document boilerplate (revision tables, legal text) unless relevant to the team.

## Step 3 — Build the deck

Read `/mnt/skills/public/pptx/SKILL.md`, then build the deck following it. This is always a **company presentation**: apply company branding — the logo is bundled in this skill at `assets/company-logo.png` (same file as in my-presentations), brand blue #300FD9 accent, 10–20 slides, max 5 bullets per slide, each under ~10 words, titles that state the point.

Recommended flow (adapt to the document):

1. Title slide — project name, "Team Briefing", date, company logo (if you have one)
2. Agenda
3. Purpose & goals
4. Scope (in / out)
5. Requirements slides — grouped by area or discipline (Dev / QA / Design)
6. Timeline & milestones
7. Risks & open questions
8. What this means for the team — who will be involved (roles, not names)
9. Next steps
10. **References slide (required)** — a compact mapping of deck topics to source locations, e.g. "Payment flow — requirements.pdf, §3.2, p.7". This slide is what makes Step 2's document references possible. If it doesn't fit on one slide, use two.

Audience rules: they're colleagues — skip basic definitions, keep it direct, focus on what the team needs to know to start working.

## Step 4 — Deliver

- Save the .pptx to `/mnt/user-data/outputs/` and present it with `present_files`.
- Give a 1–2 sentence summary of the deck structure.
- Mention any judgment calls (content cut to fit 20 slides, unclear sections in the source).
- Remind the user of the next step: run **presentation-to-tasks** (Step 2) with this deck — and keep the original document handy, since Step 2 may need it for detailed task descriptions.
