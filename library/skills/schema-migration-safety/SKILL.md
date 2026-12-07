---
name: schema-migration-safety
description: Plan or review a database schema change or migration so it can be deployed without downtime and rolled back - expand and contract, batched backfills, safe indexes and reversible steps. Use when a backend developer writes a migration, changes a table, or the owner asks whether a migration is safe.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Schema migration safety

A migration is an L3 action when run against shared or production data. This skill plans it; the owner runs it.

## Steps

1. **Describe the change** and the tables it touches, with approximate row counts.
2. **Use expand and contract:**
   - release 1: add the new column or table, nullable or with a default; write to both old and new;
   - release 2: backfill in batches, then read from the new one;
   - release 3: remove the old column, only after all code stopped using it.
3. **Check locks:** adding a non-null column or an index on a large table can block writes. Use the database's online or concurrent options where available.
4. **Backfill in batches** with a pause between batches, and make it safe to re-run.
5. **Write the rollback:** the reverse step, or a backup taken before the migration. If neither exists, say so.
6. **Check queries:** no `SELECT *` on hot paths (DB-001); no N+1 loops (DB-003).

## Output

Plan with the steps in order, each marked with its risk (LOW, MEDIUM, HIGH), the rollback for each step, and the approval needed.

## Rules

- Never drop a column or table in the same release that stops using it.
- Running the migration is L3: approval each time.
- Test the migration on a copy of realistic data before production.
