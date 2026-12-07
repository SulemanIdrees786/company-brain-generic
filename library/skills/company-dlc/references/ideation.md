# Ideation

Runs first, at every depth (S, M, L). Purpose: choose a direction before requirements are written. Output is `P/ideas.md`.

## Steps

1. **Frame.** co-pm (standard) writes the problem in 3 lines: who has it, what hurts, what success looks like. Brief it with the owner's words, saved to a file under `P/` first (rule 6).
2. **Look up.** co-researcher (cheap) finds prior art: similar products, existing code or modules in the repo, relevant docs. Facts only, with sources. Brownfield: search the repo before the web.
3. **Options.** co-pm lists 3 to 5 options. For each: idea in one line · pros · cons · rough effort (S / M / L) · main risk. Include "do nothing / reuse what exists" when it is real. With a UI, co-ux (standard) adds one line per option on the user journey it implies.
4. **Recommend.** One option, with the reason in two lines.
5. **Questions.** At most 10, each with a default (rule 8). Only questions that change which option wins.

## ideas.md

```
# Ideas: <project>
Problem: ...
Prior art: ...
| # | Option | Pros | Cons | Effort | Risk |
Recommendation: #n, because ...
Questions (default in brackets): ...
Chosen: (filled after the gate)
```

## Gate

Show the owner `ideas.md` and the questions in one message. The owner picks an option, or mixes or rejects them. Log the approval in `state.md` (date, "Ideation", chosen option, owner's word). The chosen option becomes the seed of `intent.md` (S: the one-line intent).

## Depth

- S: one short round. 2 or 3 options, no researcher unless the repo search finds nothing, `ideas.md` stays under half a page.
- M, L: the full steps above.
- If the owner already named the exact solution and says to skip, log `skipped: owner chose <solution>` in state.md. Never skip silently.
