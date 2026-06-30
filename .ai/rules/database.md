# Rules: Database (Universal)

> Engine-agnostic data rules. Postgres/MySQL/etc. specifics → plugins.

## Schema
- [ ] Enforce integrity in the database: PKs, FKs, NOT NULL, UNIQUE, CHECK.
- [ ] Choose correct types; avoid stringly-typed data.
- [ ] Normalize by default; denormalize only with a measured reason.
- [ ] Use surrogate keys unless a natural key is truly stable.

## Indexing & Queries
- [ ] Index for real query patterns; don't over-index write-heavy tables.
- [ ] No N+1 queries; batch or join.
- [ ] Always bound result sets (pagination/limits).
- [ ] Review query plans for hot paths.

## Migrations
- [ ] Forward-only, versioned migrations checked into the repo.
- [ ] Every migration has a rollback plan (or documented recovery).
- [ ] Large/live tables: expand-contract (add → backfill → switch → drop).
- [ ] Backfills are batched, idempotent, and resumable.
- [ ] Test migrations on production-like data before release.

## Safety
- [ ] Never run destructive DDL without a backup/restore path.
- [ ] Transactions around multi-statement invariants.
- [ ] Parameterized queries only — never string-concatenate SQL.
- [ ] No PII stored unencrypted where policy requires encryption.
