# Code Skeleton: Service (Use Case)

> Language-agnostic. A service orchestrates a single use case in the application
> layer. It coordinates domain objects and ports; it holds no I/O details itself.

## Responsibilities
- Implement one business operation end-to-end (a verb: `PlaceOrder`).
- Validate business preconditions; enforce domain invariants.
- Coordinate repositories/ports; manage the transaction boundary.
- Return a domain result or a typed error — never framework types.

## Must NOT
- Touch HTTP/UI/DB drivers directly (use ports).
- Mix multiple unrelated use cases in one class.

## Skeleton
```
class <UseCase>Service:
    constructor(<repos/ports>, <clock/uuid>)   # dependencies injected

    execute(command) -> Result<Output, DomainError>:
        1. validate command (shape already validated at the edge)
        2. load required aggregates via repositories
        3. apply domain logic / invariants
        4. persist changes (within a transaction if multi-step)
        5. emit domain events (if any)
        6. return Output
```

## Checklist
- [ ] One use case per service; named as a verb.
- [ ] Dependencies injected via constructor (ports, not concretes).
- [ ] Transaction boundary owned here for multi-step writes.
- [ ] Errors are typed domain errors, mapped to transport by the controller.
- [ ] Unit-tested with fake ports; no real I/O.
