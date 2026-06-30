# Workflow: Database Change

## Purpose
Change schema or data safely, with reversible migrations and zero/low downtime.

## Inputs
- The data/schema requirement
- Current schema, migration history, data volume estimates

## Required Context
- `context/architecture.md`, active DB `plugins/<db>/`, `rules/database.md`
- `memory/known-issues.md`

## Steps
1. **Model the change.** New/changed tables, columns, constraints, indexes.
   → `agents/database`
2. **Assess impact.** Data volume, lock risk, downtime, dependent code/queries.
3. **Design the migration.** Forward script + rollback plan; for big tables use
   an online/expand-contract strategy (add → backfill → switch → drop).
4. **Backfill plan** (if needed): batched, idempotent, resumable.
5. **Update application code** to match (repositories, models, queries).
   → `agents/developer`
6. **Test** the migration on a copy of production-like data; verify rollback.
   → `agents/qa`
7. **Review** for integrity, indexes, and lock behavior. → `agents/reviewer`
8. **Update ERD** per `.ai/graphify/` and record in `decision-log.md`.

## Expected Deliverables
- Forward migration + tested rollback.
- Batched backfill if required.
- Updated application data layer + queries.
- Updated ERD.

## Completion Checklist
- [ ] Migration is reversible (or has a documented recovery path).
- [ ] No long lock on a large table (expand-contract used).
- [ ] Constraints/indexes match real access patterns.
- [ ] Backfill is batched, idempotent, resumable.
- [ ] Tested on production-like data; rollback verified.
- [ ] ERD + decision log updated.
