# docs/diagrams.md — System Diagrams (Mermaid)

Visual model of how this AI workflow operates. All diagrams are Mermaid so they
render in most Markdown viewers and stay in version control.

## 1. Overall Workflow Lifecycle
```mermaid
flowchart TD
  Start([Task arrives]) --> Pre[Pre-flight:<br/>load CLAUDE.md → skill → preferences]
  Pre --> Detect{Detect stack}
  Detect --> Ctx[Load context/ + rules/]
  Ctx --> Plug[Load matching plugins/]
  Plug --> Type{Task type?}
  Type -->|feature| WF1[feature-development]
  Type -->|bug| WF2[bug-fixing]
  Type -->|refactor| WF3[refactoring]
  Type -->|api| WF4[api-development]
  Type -->|db| WF5[database-change]
  Type -->|review| WF6[code-review]
  Type -->|release| WF7[release]
  WF1 & WF2 & WF3 & WF4 & WF5 & WF6 & WF7 --> Graph[Graphify:<br/>diagram before build]
  Graph --> Exec[Execute via agents]
  Exec --> Verify[Test + Review]
  Verify --> Mem[Record memory/]
  Mem --> Done([Deliver])
```

## 2. Agent Interactions
```mermaid
flowchart LR
  Architect --> Planner --> Developer --> Reviewer
  Developer --> QA
  Reviewer --> Security
  Developer --> Database
  Developer --> Performance
  Reviewer -->|approved| ReleaseManager[Release Manager]
  ReleaseManager --> DevOps
  Debugger -.->|on failure| Developer
  Documenter -.->|throughout| Developer
```

## 3. Plugin Loading (by stack detection)
```mermaid
flowchart TD
  Repo[Project repo] --> Scan[Scan manifest/signal files]
  Scan -->|pubspec.yaml| Flutter[plugins/flutter]
  Scan -->|go.mod| Go[plugins/golang]
  Scan -->|composer.json| Laravel[plugins/laravel]
  Scan -->|@nestjs| Nest[plugins/nestjs]
  Scan -->|react| React[plugins/react]
  Scan -->|next.config| Next[plugins/nextjs]
  Scan -->|*.sql / prisma| PG[plugins/postgres]
  Scan -->|Dockerfile| Docker[plugins/docker]
  Flutter & Go & Laravel & Nest & React & Next & PG & Docker --> Active[Active plugin set]
  Active --> Core[Augments — never replaces — the core workflow]
```

## 4. Context Loading (progressive)
```mermaid
flowchart LR
  Task --> Q{What does the task need?}
  Q -->|always| Project[project.md + stack.md]
  Q -->|crosses boundaries| Arch[architecture.md]
  Q -->|writes code| Style[coding-style.md]
  Q -->|adds dep| Deps[dependencies.md]
  Q -->|domain terms| Glos[glossary.md]
  Q -->|business rule| Biz[business.md]
  Project & Arch & Style & Deps & Glos & Biz --> Ready[Primed for task]
```

## 5. Implementation Lifecycle (single change)
```mermaid
sequenceDiagram
  participant U as User
  participant C as Claude
  participant G as Graphify
  participant T as Tests
  U->>C: Request
  C->>C: Load order + detect stack
  C->>G: Generate/inspect diagram
  G-->>C: Design validated
  C->>C: Plan (atomic steps)
  loop each step
    C->>C: Implement (smallest correct change)
    C->>T: Run lint + tests
    T-->>C: Green
  end
  C->>C: Self-review (correctness/security/clarity)
  C->>U: Deliver + record memory
```

## 6. Two-Layer Model
```mermaid
flowchart TB
  subgraph Core["Immutable Core (never changes)"]
    skill[skill.md]
    pref[preferences.md]
    agents[agents/]
    wf[workflows/]
    rules[rules/]
    tmpl[templates/]
  end
  subgraph Proj["Per-Project Layer (filled each project)"]
    ctx[context/]
    plug[active plugins/]
    mem[memory/]
    cfg[config/]
  end
  Core --> App[Consistent engineering on any project]
  Proj --> App
```
