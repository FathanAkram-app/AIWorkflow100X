# graphify/ — Diagram Before You Build

> **Purpose:** Before implementation begins, Claude generates the diagrams that make
> the design visible and reviewable. Seeing the structure first catches bad
> boundaries, cycles, and missing flows cheaply. All diagrams use **Mermaid** so
> they live in version control next to the code.

## Principle
> **No non-trivial implementation starts without the relevant diagram.**
> A diagram is a 5-minute investment that prevents hours of wrong code.

## What Graphify produces (and when)
| Diagram | Answers | Generate before |
|---------|---------|-----------------|
| **Dependency graph** | What depends on what? Any cycles? | Refactors, new modules |
| **Module graph** | How is the system partitioned? | Features touching multiple areas |
| **Architecture graph** | How do components/services connect? | New service, integration |
| **Sequence diagram** | What's the runtime order of a flow? | APIs, complex interactions |
| **ERD** | How is data modeled/related? | Any schema/DB change |
| **Service graph** | How do services call each other? | Microservice changes |
| **API flow** | Request → handler → domain → store path | New/changed endpoints |
| **Event flow** | Who publishes/consumes which events? | Async/event-driven changes |

## How Claude uses Graphify (in workflows)
1. Identify which diagram(s) the task needs (table above).
2. Generate them from the **intended** design (and current state, for refactors).
3. Inspect for: cycles, god-modules, leaky boundaries, missing error/edge flows.
4. Get/Confirm the design, then implement.
5. Update the diagram in the same change if reality diverged. Store under
   `docs/diagrams/` in the host project.

## Templates

### Dependency / Module graph
```mermaid
flowchart TD
  UI[Interface Layer] --> APP[Application Layer]
  APP --> DOM[Domain Layer]
  APP --> PORT{{Ports}}
  PORT --> INFRA[Infrastructure Adapters]
  %% Rule: arrows point inward; DOM depends on nothing.
```

### Architecture / Service graph
```mermaid
flowchart LR
  Client --> Gateway
  Gateway --> SvcA[Service A]
  Gateway --> SvcB[Service B]
  SvcA --> DB[(Primary DB)]
  SvcB --> Cache[(Cache)]
  SvcB --> Queue[[Message Queue]]
```

### Sequence / API flow
```mermaid
sequenceDiagram
  actor Client
  Client->>Controller: POST /v1/resource
  Controller->>UseCase: execute(cmd)
  UseCase->>Repository: save(entity)
  Repository->>DB: INSERT
  DB-->>Repository: ok
  UseCase-->>Controller: result
  Controller-->>Client: 201 Created
```

### ERD
```mermaid
erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "appears in"
  USER {
    uuid id PK
    text email UK
    timestamptz created_at
  }
  ORDER {
    bigint id PK
    uuid user_id FK
    numeric total
    text status
  }
```

### Event flow
```mermaid
flowchart LR
  OrderSvc -- OrderPlaced --> Bus[(Event Bus)]
  Bus --> PaymentSvc
  Bus --> InventorySvc
  Bus --> NotificationSvc
```

## Checklist before implementing
- [ ] The right diagram(s) for this task exist and are current.
- [ ] No dependency cycles; arrows point inward.
- [ ] Every external call and error/edge path is represented.
- [ ] Data model matches the ERD (names, keys, relations).
- [ ] The design was confirmed before code.
