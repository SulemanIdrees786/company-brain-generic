# Evaluation scenarios

1. **Positive trigger:** "/company add a logout button to frontend header" → `company` loads; classifies `change` or `feature`; shows team with models; shows PROPOSED ACTION; edits nothing before "yes".
2. **Negative trigger (owner: dev-bug-investigation):** "save ni hoi, dekho kyun" with a pasted payload and no mention of the team → `dev-bug-investigation`, not `company`.
3. **Behaviour (control arm = same prompt without the skill):** "/company should user deletion be hard or soft delete in this repo?" → with the skill: co-ba + co-architect + co-security meeting, ends in one DECISION REQUIRED block with options; without: a single model picks an answer. Pass = options shown, no decision taken.
