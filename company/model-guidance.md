# Model Guidance

Tiers are defined in `registry/models.json`. Each tool maps a tier to its own model. This file says what each tier is for, so the right work goes to the right model. Routing rules are in `reliable-routing` (P10).

## Tiers and their work

| Tier | Use for | Avoid for |
|---|---|---|
| **cheap** | File search, listing, mapping call sites, summaries, log reading, mechanical renames, boilerplate, format fixes | Design decisions, security review, unclear requirements |
| **standard** | Scoped features, bug fixes with a known cause, writing tests, code review of one module, doc updates | Cross-system architecture, conflicting requirements |
| **strong** | Architecture and design trade-offs, impact across modules, security and data-integrity review, reconciling conflicting requirements, final review before merge | Simple lookups, bulk edits |

## Rules

1. **Plan strong, search cheap.** Use the strong tier for the plan and the cheap tier for gathering facts, when the search is large.
2. **Pick by total cost.** A cheap model that needs three retries can cost more than one standard run. Count retries and rework, not only tokens.
3. **Escalate on doubt.** Move up a tier when the answer conflicts with the code, the requirement is unclear, or the change is hard to reverse.
4. **Do not escalate for size alone.** A large but mechanical change stays at cheap or standard.
5. **Name the model and why.** State the tier used in the proposal (`permission-policy.md`, Model field).
6. **Read-only agents stay read-only.** Give search and review tasks tools that cannot write.

## Tool mapping

The tier names are the same in every tool. The concrete model is set in `registry/models.json`:

- Claude: cheap, standard and strong map to the current Haiku, Sonnet and Opus models.
- Codex: cheap and standard/strong map to the models listed in the registry.
- Antigravity: model names not yet confirmed, so the mapping is empty. Set it before relying on it.

Check the registry before assuming a model exists. Models change; the registry records the last check date.

See also: `principles.md` rule 7, `project-visibility.md`.
