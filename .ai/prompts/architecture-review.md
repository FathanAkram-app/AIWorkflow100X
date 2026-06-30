# Prompt: Architecture Review

```
Follow .ai/CLAUDE.md, then act as agents/architect.

Review target: <system / module / proposed design>
Concern driving the review: <scaling / coupling / new feature fit / cost>

Use context/architecture.md, business.md, and the active plugin. Assess:
- boundaries & dependency direction,
- coupling/cohesion and seams,
- fit for current + clearly-foreseen needs (no over-engineering),
- risks and the cheapest de-risking step.
Provide a Mermaid diagram of the current vs. proposed shape, 2+ options with
trade-offs, and a recommendation. Flag ADR-worthy decisions.
```
