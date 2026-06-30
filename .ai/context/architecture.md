# context/architecture.md — System Architecture

> **Purpose:** How this system is structured and why. Claude consults this before
> proposing changes that cross module or service boundaries. Keep it current —
> stale architecture docs are worse than none.

## Architecture Style
- **Pattern:** (monolith | modular monolith | microservices | serverless | …) — TBD
- **Rationale:** TBD

## High-Level Diagram
```mermaid
flowchart LR
  Client --> API
  API --> Domain[Domain / Use Cases]
  Domain --> DB[(Database)]
  Domain --> Ext[External Services]
```
> Replace with the real component diagram. See `.ai/graphify/` for diagram specs.

## Components / Modules
| Module | Responsibility | Depends on | Owner |
|--------|----------------|------------|-------|
| TBD | TBD | TBD | TBD |

## Boundaries & Layering
- **Domain layer:** TBD (no I/O, no framework)
- **Application layer:** TBD (use cases, ports)
- **Infrastructure layer:** TBD (adapters)
- **Interface layer:** TBD (delivery)

## Data Flow
- **Request lifecycle:** TBD
- **Async / background jobs:** TBD
- **Events / messaging:** TBD

## Cross-Cutting Concerns
- **AuthN / AuthZ:** TBD
- **Logging / tracing:** TBD
- **Error handling strategy:** TBD
- **Caching:** TBD
- **Configuration:** TBD

## Non-Functional Requirements
- **Scalability:** TBD
- **Availability target:** TBD
- **Latency budget:** TBD
- **Security posture:** TBD

## Known Architectural Risks
- TBD (link to [`../memory/known-issues.md`](../memory/known-issues.md))
