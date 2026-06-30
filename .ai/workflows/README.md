# workflows/ — Reusable, Language-Agnostic Procedures

> **Purpose:** A workflow is the *process* for a class of task. It orchestrates
> agents, prompts, templates, context, and the active plugin. **Workflows never
> change between projects** — only the plugin and context they pull in change.

## How to pick a workflow
| If the task is… | Use |
|------------------|-----|
| Build something new | [feature-development](./feature-development.md) |
| Design/review a UI (look, feel, motion, UX) | [ui-ux-design](./ui-ux-design.md) |
| Fix a defect | [bug-fixing](./bug-fixing.md) |
| Improve code without changing behavior | [refactoring](./refactoring.md) |
| Write/update docs | [documentation](./documentation.md) |
| Add/change an API | [api-development](./api-development.md) |
| Change the schema/data | [database-change](./database-change.md) |
| Review a change | [code-review](./code-review.md) |
| Assess security | [security-review](./security-review.md) |
| Make it faster | [performance](./performance.md) |
| Ship it | [release](./release.md) |

## Common shape
Every workflow has: **Purpose · Inputs · Required Context · Steps · Expected
Deliverables · Completion Checklist**. Steps reference agents (`→ architect`) and
the `graphify/` diagram step where useful.

## Universal pre-flight (runs before any workflow)
1. Read `.ai/CLAUDE.md` → `skill.md` → `preferences.md`.
2. Detect the stack; load matching `.ai/plugins/<stack>/`.
3. Load relevant `.ai/context/` and `.ai/rules/`.
4. Check `.ai/memory/` for related lessons/known issues.
5. Then enter the chosen workflow.
