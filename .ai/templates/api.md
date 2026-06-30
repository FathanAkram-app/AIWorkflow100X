# API: <Method> <path>  — <short purpose>

- **Version:** v1  ·  **Auth:** <none | bearer | api-key | …>  ·  **Idempotent:** yes/no

## Description
<What it does and when to use it.>

## Request
**Path params:** `<id>` — <…>
**Query params:** `<page, limit, sort, filter>` — <…>
**Headers:** `Authorization`, `Idempotency-Key` (if unsafe op)

```json
// body
{
  "<field>": "<type — constraint>"
}
```

## Responses
| Status | Meaning | Body |
|--------|---------|------|
| 200/201 | success | <resource> |
| 400 | validation error | error envelope |
| 401/403 | auth/authz | error envelope |
| 404 | not found | error envelope |
| 409 | conflict | error envelope |

```json
// success
{ "data": { } }
// error envelope
{ "error": { "code": "<STABLE_CODE>", "message": "<human>", "correlationId": "<uuid>" } }
```

## Validation Rules
- <field>: <rule>

## Flow
```mermaid
sequenceDiagram
  Client->>API: <Method> <path>
  API->>UseCase: execute
  UseCase->>Store: read/write
  API-->>Client: <status>
```

## Notes
<Rate limits, pagination contract, deprecation, examples (curl).>
