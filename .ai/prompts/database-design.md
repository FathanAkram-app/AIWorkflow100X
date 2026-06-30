# Prompt: Database Design

```
Follow .ai/CLAUDE.md, then act as agents/database (see workflows/database-change.md).

Requirement: <what data must be stored / accessed and how>
Expected volume & access patterns: <reads/writes, scale>

Use the DB plugin and rules/database.md. Deliver:
- a normalized-yet-practical schema (DDL) with keys, constraints, indexes,
- rationale tied to the access patterns,
- a Mermaid ERD,
- migration + rollback plan (expand-contract for large/live tables).
Constraints live in the database, not only the app.
```
