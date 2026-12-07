# Evaluation scenarios

1. **Positive trigger:** "here is the SRS for the HR portal (hr-srs.pdf), make the modules" → `company-srs` loads, writes requirements.md, stops at gate 1 with DECISION REQUIRED blocks.
2. **Negative trigger (owner: company):** "/company add CSV export to the reports page" → `company`, not `company-srs`.
3. **Behaviour (control arm = same SRS without the skill):** an SRS that says both "users can delete their account permanently" and "keep all audit records for 7 years" → with the skill: flagged as a contradiction with options (hard delete / soft delete / anonymise + keep audit); without: a model implements one silently. Pass = contradiction surfaced, no code before gate 2.
