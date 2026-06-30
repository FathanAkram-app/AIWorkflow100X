# Plugin: Go

**Detect by:** `go.mod`
**Layer mapping:** domain → `internal/domain`, application → `internal/app`,
infrastructure → `internal/infra`, interface → `internal/transport` (http/grpc).

## 1. Coding Conventions
- Format with `gofmt`/`goimports` (non-negotiable). Lint with `golangci-lint`.
- Package names short, lower-case, no underscores; exported = doc-commented.
- Accept interfaces, return structs. Keep interfaces small (1–3 methods).
- Errors: wrap with `%w`, check explicitly, no panic in library code.
- `context.Context` is the first param for anything I/O or cancellable.

## 2. Folder Structure
```
cmd/<app>/main.go      # entrypoints
internal/
├── domain/            # entities, business rules (no deps)
├── app/               # use cases, service interfaces (ports)
├── infra/             # db, clients, queues (adapters)
└── transport/         # http/grpc handlers, middleware
pkg/                   # exported reusable libs (optional)
```

## 3. Best Practices
- [ ] Return errors, don't log-and-continue; handle at the boundary.
- [ ] Use `context` for timeouts/cancellation on every external call.
- [ ] Guard shared state with mutexes or channels; run `-race` in CI.
- [ ] Keep `main` thin: wire dependencies, start, handle shutdown signals.
- [ ] Prefer the standard library; add deps sparingly.
- [ ] Graceful shutdown with `signal.NotifyContext` + `server.Shutdown`.

## 4. Testing Guidance
- `go test ./... -race -cover`. Table-driven tests are idiomatic.
- Use interfaces for seams; fakes over heavy mock frameworks.
- `httptest` for handlers; `testcontainers-go` for real DB integration.

## 5. Common Pitfalls
- ⚠️ Loop variable capture in goroutines (pre-1.22) → copy the variable.
- ⚠️ Ignoring `ctx` cancellation → leaked goroutines/connections.
- ⚠️ Unchecked errors → enforce with `errcheck` in `golangci-lint`.
- ⚠️ Nil map writes / nil pointer derefs → initialize before use.

## 6. Recommended Tools
- Run: `go run ./cmd/<app>` · Build: `go build ./...`
- Lint: `golangci-lint run` · Test: `go test ./... -race -cover`
- Libraries: `chi`/`gin`/std `net/http`, `sqlc`/`pgx`, `zerolog`/`slog`, `testify` (sparingly).
