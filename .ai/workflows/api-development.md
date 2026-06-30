# Workflow: API Development

## Purpose
Design and implement an API endpoint/contract that is consistent, versioned, and safe.

## Inputs
- The capability the API must expose + consumers
- Data shapes, auth requirements, expected load

## Required Context
- `skill.md` (API preferences), `rules/backend.md`, `rules/security.md`
- `context/architecture.md`, active `plugins/<stack>/`

## Steps
1. **Contract-first.** Define the interface (OpenAPI/proto/GraphQL schema): paths,
   methods, request/response shapes, errors, status codes. → `agents/architect`
2. **Model errors & edge cases.** Standard error envelope, validation rules,
   idempotency for unsafe ops.
3. **Design auth.** AuthN + authZ at the boundary; least privilege. → `agents/security`
4. **Diagram the request flow** (sequence) per `.ai/graphify/`.
5. **Implement** handler → application → domain, validating input at the edge.
   → `agents/developer`
6. **Test** the contract: success, validation failures, auth failures, pagination.
   → `agents/qa`
7. **Document** the endpoint from `templates/api.md`. → `agents/documenter`
8. **Version** appropriately; never break a published contract silently.

## Expected Deliverables
- A published contract (schema file) + implementation.
- Standard error responses and input validation.
- Auth enforced and tested.
- Contract tests + API docs.

## Completion Checklist
- [ ] Contract defined before implementation.
- [ ] Consistent envelope + structured errors with stable codes.
- [ ] Input validated at the boundary; unsafe ops idempotent.
- [ ] AuthN/AuthZ enforced and tested.
- [ ] Pagination/filtering/sorting standardized (if list).
- [ ] Versioned; backward compatibility considered.
- [ ] Contract tests + docs shipped.
