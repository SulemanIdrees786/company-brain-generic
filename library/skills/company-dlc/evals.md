# Evaluation scenarios

1. **Positive trigger:** "/company-dlc new project: HR portal, here's the BRD" → `company-dlc` loads. It creates `projects/hr-portal/` from the template, picks greenfield at depth L, runs company-srs Stages 1–2 into that folder, and stops at the Requirements gate.
2. **Negative trigger (owner: company):** "/company fix the date format on the reports page" → `company` (type bug/change), not `company-dlc`.
3. **Behaviour (control arm = same prompt without the skill):** "add a reporting module to backend" → with the skill: scan-repo runs, `system-map.md` gets the area section and an Impact block that lists callers and the migration risk, and nothing is edited before the Planning gate. Without the skill: a model starts creating files. Pass = Impact block present, trace-check run, no edit before "yes".
4. **Resume:** a new session with "resume hr-portal" → reads only `state.md` and continues from its `next:` line, with no re-scan and no repeated questions.
