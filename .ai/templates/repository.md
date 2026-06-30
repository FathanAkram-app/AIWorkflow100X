# Code Skeleton: Repository

> Language-agnostic. Defer syntax/idioms to the active plugin. A repository is the
> **port** that hides the data store from the domain. Domain depends on the
> interface; infrastructure provides the implementation.

## Responsibilities
- Translate between domain entities and storage representation (DTO/row ↔ entity).
- Expose intention-revealing methods (`findActiveByUserId`), not raw CRUD leakage.
- Encapsulate query details, transactions, and error mapping.

## Must NOT
- Contain business rules (those live in the domain/service).
- Leak ORM/framework types past its boundary.
- Return unbounded result sets — accept pagination.

## Interface (port — lives in domain/application)
```
interface <Entity>Repository:
    findById(id) -> <Entity> | NotFound
    findMany(filter, page) -> Page<<Entity>>
    save(entity) -> <Entity>          # insert or update
    delete(id) -> void
```

## Implementation (adapter — lives in infrastructure)
```
class Sql<Entity>Repository implements <Entity>Repository:
    constructor(db)                   # injected connection/ORM
    # map rows <-> entities; parameterized queries only
    # wrap multi-statement invariants in a transaction
    # map store errors to domain errors (e.g. UniqueViolation -> Conflict)
```

## Checklist
- [ ] Interface in domain/application; impl in infrastructure.
- [ ] Parameterized queries; no string concatenation.
- [ ] Pagination on list methods.
- [ ] Store errors mapped to domain errors.
- [ ] Covered by integration tests against a real (containerized) store.
