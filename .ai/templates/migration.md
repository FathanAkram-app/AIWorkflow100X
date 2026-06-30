# Migration: <NNN>_<short_name>

- **Date:** YYYY-MM-DD  ·  **Author:** <…>  ·  **Reversible:** yes/no
- **Strategy:** in-place | expand-contract | online

## Purpose
<What schema/data change and why. Link feature/ADR.>

## Impact Assessment
- **Tables affected:** <…>  ·  **Approx rows:** <…>
- **Lock risk:** <none/low/high>  ·  **Downtime:** <none/required>
- **Dependent code/queries:** <…>

## Forward (up)
```sql
-- DDL/DML. For big live tables: add nullable col → backfill batched → add constraint.
```

## Rollback (down)
```sql
-- Exact reverse, or documented recovery path if irreversible.
```

## Backfill (if any)
- Batched: <batch size>  ·  Idempotent: yes  ·  Resumable: yes
```sql
-- batched update loop / job description
```

## Verification
- [ ] Runs up + down cleanly on production-like data
- [ ] Constraints reject invalid data
- [ ] Query plans acceptable on hot paths
- [ ] App code updated to match
- [ ] ERD updated (graphify)
