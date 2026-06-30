# Architecture: <system name>

- **Version:** <…>  ·  **Last updated:** YYYY-MM-DD  ·  **Owner:** <…>

## 1. Overview
<What the system does and the chosen architecture style + why.>

## 2. Context Diagram
```mermaid
flowchart LR
  User --> System
  System --> Ext[External Services]
```

## 3. Components
| Component | Responsibility | Tech | Depends on |
|-----------|----------------|------|------------|
| <…> | <…> | <…> | <…> |

## 4. Container / Module Diagram
```mermaid
flowchart TD
  UI --> APP[Application]
  APP --> DOM[Domain]
  APP --> INFRA[Infrastructure]
```

## 5. Key Flows
<Sequence diagrams for the critical journeys (graphify).>

## 6. Data
<Stores, ownership, the ERD (or link), retention.>

## 7. Cross-Cutting Concerns
<Auth, logging/tracing, error handling, caching, config.>

## 8. Non-Functional Requirements
<Scale, availability, latency, security, cost.>

## 9. Risks & Trade-offs
<Known weak points and accepted compromises (link ADRs).>
