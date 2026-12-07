# Lessons

One line per lesson: date · what happened · what to do instead. Newest first.

- 2026-11-05 · Owner asked for a clean two-app workspace layout · Keep frontend and backend as separate apps in one repo.
- 2026-10-22 · A PR draft included "Generated with Claude Code" · Never add AI attribution to commits or PRs.
- 2026-10-12 · Unrequested code changes were discarded · Report bug + cause + fix first, change code only after approval.
- 2026-10-28 · Dev server served stale code during a fix test · Confirm the running server serves the edited code before re-testing.
- 2026-11-03 · Owner said machine setup (Node PATH, Postgres, .env DB name and password) is theirs ("you start everything else, leave this issues to me") · Route around machine issues, never edit PATH/.env/services; ask the owner and build the rest.
- 2026-11-03 · The VS Code integrated browser held the owner's own login for the dev app · Before driving a browser test, check whose session is in localStorage and ask before logging it out; clean up test data by ownership, not by name pattern.
