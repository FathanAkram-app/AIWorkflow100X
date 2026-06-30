# Plugin: PostgreSQL

**Detect by:** `*.sql`, `schema.prisma`, `migrations/`, `DATABASE_URL=postgres://…`

## 1. Coding Conventions
- `snake_case` for tables (plural) and columns; `id` PK as `bigint`/`uuid`.
- Timestamps `created_at`/`updated_at` as `timestamptz` (always UTC).
- Explicit types; use `numeric` for money (never float), `text` over `varchar(n)` unless bounded.
- Name constraints/indexes meaningfully (`idx_orders_user_id`, `fk_orders_user`).

## 2. Folder Structure
```
migrations/            # versioned, ordered, forward-only
db/
├── schema.sql         # generated current schema (source of truth doc)
├── seeds/             # seed data
└── queries/           # reusable/complex SQL (or sqlc/Prisma models)
```

## 3. Best Practices
- [ ] Integrity in the DB: PK, FK (with `ON DELETE` intent), NOT NULL, UNIQUE, CHECK.
- [ ] Index foreign keys and real query predicates; verify with `EXPLAIN (ANALYZE)`.
- [ ] Use transactions for multi-statement invariants.
- [ ] Parameterized queries only; never string-concatenate.
- [ ] Expand-contract for live schema changes; `CREATE INDEX CONCURRENTLY` for big tables.
- [ ] Use partial/covering indexes where they pay off; avoid over-indexing writes.

## 4. Testing Guidance
- Run migrations up+down in CI against a disposable Postgres (testcontainers/service).
- Seed deterministic data; assert constraints actually reject bad data.
- Test query performance on production-like row counts for hot paths.

## 5. Common Pitfalls
- ⚠️ `ALTER TABLE` taking `ACCESS EXCLUSIVE` lock on a big live table → use safe patterns.
- ⚠️ Missing FK index → slow joins/cascades.
- ⚠️ `float` for money → rounding errors. Use `numeric`.
- ⚠️ Unbounded `IN`/result sets → paginate; watch parameter limits.
- ⚠️ Timezone-naive `timestamp` → use `timestamptz`.

## 6. Recommended Tools
- Migrations: Flyway/Liquibase/`golang-migrate`/Prisma/Atlas.
- Access: `psql`, `pgcli`; analyze with `EXPLAIN (ANALYZE, BUFFERS)`.
- Tuning: `pg_stat_statements`, `auto_explain`.
