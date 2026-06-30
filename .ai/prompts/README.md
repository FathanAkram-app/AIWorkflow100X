# prompts/ — Ready-to-Use, Context-Aware Prompts

> **Purpose:** Copy-paste prompts that already wire in the right context, rules,
> plugin, and workflow. Each prompt is a thin trigger — the heavy lifting lives in
> the referenced workflow/agent. Fill the `<…>` placeholders and go.

## Convention
Every prompt starts by telling Claude to honor the loading order, then names the
workflow/agent to run. They reference context by path so Claude pulls only what it
needs.

## Index
| Prompt | Runs |
|--------|------|
| [create-feature](./create-feature.md) | feature-development workflow |
| [design-ui](./design-ui.md) | ui-ux-design workflow (ui-ux-pro-max skill) |
| [review-code](./review-code.md) | code-review workflow |
| [fix-bug](./fix-bug.md) | bug-fixing workflow |
| [generate-tests](./generate-tests.md) | qa agent |
| [explain-code](./explain-code.md) | explainer |
| [improve-performance](./improve-performance.md) | performance workflow |
| [refactor](./refactor.md) | refactoring workflow |
| [security-audit](./security-audit.md) | security-review workflow |
| [generate-documentation](./generate-documentation.md) | documentation workflow |
| [commit-message](./commit-message.md) | commit helper |
| [pr-review](./pr-review.md) | code-review workflow (PR scope) |
| [architecture-review](./architecture-review.md) | architect agent |
| [database-design](./database-design.md) | database agent |
| [api-design](./api-design.md) | api-development workflow |
