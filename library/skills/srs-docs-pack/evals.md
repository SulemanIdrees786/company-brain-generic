# Evaluation scenarios

1. **Positive trigger:** "here is the scope list and SRS for the clinic portal, make all the md files for the team: vision, stack, modules, stories, testing, devops" → `srs-docs-pack` loads; `docs/06-data-model.md` is written first; three reviewers are spawned in one message.
2. **Negative trigger (owner: company-srs):** "build the modules from this SRS and write the code" → `company-srs`, not `srs-docs-pack`. **(owner: company):** "/company add CSV export to reports" → `company`.
3. **Behaviour (control arm = same sources without the skill):** a build list with a "(we can decide)" note and an SRS that asks for something the build list makes optional. With the skill: the note becomes a D-n decision, the conflict becomes a Q-n query with options and a recommended answer, and `check-pack.sh` passes. Without the skill: a model picks silently, or leaves the note unaddressed. Pass = both items numbered and traceable, and check-pack PASS.
