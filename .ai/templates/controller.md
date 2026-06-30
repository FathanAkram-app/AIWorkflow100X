# Code Skeleton: Controller (Interface/Delivery)

> Language-agnostic. The controller is the thin edge between transport (HTTP/RPC/CLI)
> and the application layer. Keep it dumb.

## Responsibilities
- Parse + validate the incoming request (shape/types) at the boundary.
- Map request → use-case command; invoke the service.
- Map result/domain-error → transport response (status + envelope).
- Enforce authN/authZ (often via middleware/guards).

## Must NOT
- Contain business logic (delegate to a service).
- Access the database directly.
- Leak domain/internal errors raw to the client.

## Skeleton
```
class <Resource>Controller:
    constructor(<useCaseService>)

    handle(request) -> response:
        1. authenticate / authorize (guard/middleware)
        2. validate + parse request into a command (reject 400 on failure)
        3. result = service.execute(command)
        4. match result:
             Ok(output)      -> 200/201 + serialize(output)
             Err(NotFound)   -> 404 envelope
             Err(Conflict)   -> 409 envelope
             Err(Validation) -> 400 envelope
        5. attach correlation id; never expose internals
```

## Checklist
- [ ] No business logic; pure translation.
- [ ] Input validated at the boundary.
- [ ] AuthN/AuthZ enforced.
- [ ] Consistent error envelope with stable codes + correlation id.
- [ ] Thin enough to need only light tests; logic tested in the service.
