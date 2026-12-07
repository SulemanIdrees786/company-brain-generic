---
name: session-retrospective
description: Use at the end of a work session or a finished task - review what went wrong, what the owner corrected, and what worked, then propose lessons and memory updates for the owner to approve. Triggers on "what did we learn", "retro", "capture lessons", "what should we remember", or the end of a long task.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Session retrospective

Turn one session into a short list of lessons the owner can approve. Write nothing until approved.

1. **Collect the evidence:** the owner's corrections, failed steps, rework, and any step that took many tries.
2. **Classify each item:**
   - **Rule:** a standing preference (for example, "always ask before editing") → a memory entry of type feedback.
   - **Lesson:** a cause and a fix that could recur (for example, a build step that needs a flag) → `lessons.md`.
   - **Decision:** a choice that changes how the team works → a new ADR using `decisions/ADR-template.md`.
   - **One-off:** nothing to keep. Drop it.
3. **Check for duplicates** in `memory/` and `decisions/` before proposing anything new. Update an existing entry instead of adding one.
4. **Propose** the list: item, class, proposed text, file. Wait for the owner's yes per item.

## Rules

- Keep personal details out of shared files. Names, paths and private project facts go to the owner's own private memory, not the shared brain (ADR-0011).
- A lesson needs a cause and a fix. "Was slow" is not a lesson.
- Do not record the owner's private data or secrets, even if they appeared in the session.
- Only the owner's approval makes an entry. Silence does not.
