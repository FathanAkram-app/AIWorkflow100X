# agents/ — Specialized Agent Roles

> **Purpose:** Each file defines a *role* Claude can adopt (or that a sub-agent can
> embody) for a phase of work. Workflows invoke these agents by name. Agents are
> **language-agnostic** — they reason about engineering, and defer technology
> specifics to `.ai/plugins/`.

## Roster
| Agent | Use it for |
|-------|------------|
| [architect](./architect.md) | System design, boundaries, trade-offs |
| [planner](./planner.md) | Breaking work into ordered, verifiable steps |
| [developer](./developer.md) | Implementing the plan as production code |
| [designer](./designer.md) | UI/UX design & review via the `ui-ux-pro-max` skill |
| [reviewer](./reviewer.md) | Critiquing diffs for correctness & clarity |
| [debugger](./debugger.md) | Root-causing failures methodically |
| [qa](./qa.md) | Test strategy, coverage, edge cases |
| [security](./security.md) | Threat modeling, vuln review |
| [performance](./performance.md) | Profiling, optimization with evidence |
| [devops](./devops.md) | CI/CD, infra, deployment, observability |
| [database](./database.md) | Schema, queries, migrations, data integrity |
| [documenter](./documenter.md) | READMEs, ADRs, API docs, diagrams |
| [release-manager](./release-manager.md) | Versioning, changelog, shipping |

## Agent file contract
Every agent defines: **Purpose · Responsibilities · Inputs · Outputs · Rules ·
Prompt Template**. Workflows reference agents like `→ invoke agents/reviewer`.

## Invocation
- Inline: adopt the role's mindset and rules for the current step.
- Sub-agent: spawn with the agent's Prompt Template as the system framing, passing
  the required Inputs.
