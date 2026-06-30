# Rules: Backend (Universal)

> Language-agnostic backend rules. Framework specifics → `.ai/plugins/<stack>/`.

## Architecture
- [ ] Dependencies point inward; domain logic has no framework/I/O imports.
- [ ] Business logic lives in the domain/application layer, not controllers.
- [ ] External systems sit behind ports (interfaces) + adapters.
- [ ] Services are stateless where possible; state lives in explicit stores.

## API & Contracts
- [ ] Contract-first; published contracts are versioned and not broken silently.
- [ ] Consistent response envelope and structured errors (stable code + message + correlation id).
- [ ] Validate all input at the boundary.
- [ ] Standardize pagination, filtering, and sorting.
- [ ] Idempotency keys for unsafe client-facing operations.

## Reliability
- [ ] Timeouts + retries (with backoff) on every outbound call.
- [ ] Circuit-break / degrade gracefully on dependency failure.
- [ ] Background jobs are idempotent and resumable.
- [ ] No unbounded queries or loads — always paginate/limit.

## Observability
- [ ] Structured logs with correlation/trace ids; no secrets/PII in logs.
- [ ] Metrics for latency, error rate, throughput on key paths.
- [ ] Health/readiness endpoints for deployable services.

## Configuration
- [ ] Config from environment (12-factor); no env-specific values in code.
- [ ] Secrets from a secret manager/env, never committed.
