# docs/loading-order.md — Why the Loading Order Is Optimal

The AI Loading Order (defined in `.ai/CLAUDE.md` §3) is deliberate. Each layer
**narrows the search space** for the next, so by the time Claude reaches the task
it already knows who I am, how to behave, what the project is, and which rules and
tech apply.

## The order
```
1. CLAUDE.md        rules of engagement   → HOW to operate at all
2. skill.md         engineering identity  → HOW I build software
3. preferences.md   behavior contract     → HOW to communicate/act
4. context/         project facts         → WHAT this project is
5. rules/           universal rules       → WHAT constraints always hold
6. plugins/<stack>  tech specifics        → WHAT idioms this stack needs
7. workflows/<task> the procedure         → HOW to execute this task class
8. memory/          accumulated experience→ WHAT we already learned here
9. current task     the request           → WHAT to do now
```

## Why this sequence

| Step | Why it must come before the next |
|------|----------------------------------|
| 1 → 2 | You can't apply an identity until you know the rules of engagement. |
| 2 → 3 | *How I build* frames *how to communicate* about building. |
| 3 → 4 | Behavior is general; project facts specialize it. |
| 4 → 5 | Rules are interpreted in light of the project's reality. |
| 5 → 6 | Universal rules first; plugins refine them for the stack (never override safety). |
| 6 → 7 | Knowing the stack lets the workflow pull the right idioms. |
| 7 → 8 | The procedure tells you *what* experience is relevant to recall. |
| 8 → 9 | Only now act — fully primed, minimal chance of a wrong assumption. |

## Design properties
- **Progressive disclosure.** Don't load everything — load what the next step needs.
  `context/` and `plugins/` are read by relevance, not wholesale.
- **Stable → volatile.** Identity/behavior rarely change; task changes every time.
  Putting stable layers first maximizes reuse and cache-friendliness.
- **Precedence is explicit.** On conflict: `context/coding-style.md` > `config.yml`
  > universal `rules/`/`preferences.md`; and **safety rules are never overridden**
  by a plugin or preference.
- **Fail-safe.** If a project layer (context/plugin) is missing, Claude falls back
  to the core and *says so* rather than inventing facts.

## Diagram
```mermaid
flowchart TD
  A[CLAUDE.md<br/>rules of engagement] --> B[skill.md<br/>identity]
  B --> C[preferences.md<br/>behavior]
  C --> D[context/<br/>project facts]
  D --> E[rules/<br/>universal]
  E --> F[plugins/&lt;stack&gt;<br/>tech specifics]
  F --> G[workflows/&lt;task&gt;<br/>procedure]
  G --> H[memory/<br/>experience]
  H --> I[Current Task]
  classDef core fill:#1f2937,stroke:#60a5fa,color:#fff;
  classDef proj fill:#064e3b,stroke:#34d399,color:#fff;
  class A,B,C,E,G core;
  class D,F,H proj;
```
Blue = immutable core · Green = per-project layer.
