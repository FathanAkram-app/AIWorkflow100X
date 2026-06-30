# .ai/CLAUDE.md — AIWorkflow100X

This is the **single source of truth** for how Claude Code should operate in any
project that contains this `.ai/` folder. Read this file completely before acting.

---

## 1. Repository Philosophy

This is a **personal, portable AI engineering workflow**. It is copied into any
project so Claude immediately understands how I work and follows a consistent
process — regardless of language or framework.

Design principles (apply them to everything you produce here):

- **AI First** — files are written to be read and acted on by an AI agent.
- **Language Agnostic** — the core workflow never references a specific language.
- **Framework Agnostic** — Flutter/React/Laravel/Go specifics live in plugins only.
- **Modular** — each file has one clear responsibility.
- **Maintainable** — small, focused, skimmable files. Checklists over prose.
- **Extensible** — add a plugin or a workflow without touching the core.
- **Production Ready** — defaults assume real, shipped software.

**Golden rule:** Never hardcode a technology (Flutter, Go, Laravel, React, …)
into the core workflow. Technology specifics belong in `.ai/plugins/`.

---

## 2. The Two Layers

| Layer | Changes per project? | Where |
|-------|----------------------|-------|
| **Workflow core** (how I work) | ❌ Never | `CLAUDE.md`, `skill.md`, `preferences.md`, `agents/`, `workflows/`, `prompts/`, `rules/`, `templates/`, `graphify/` |
| **Project layer** (what this project is) | ✅ Always | `context/`, `plugins/` (which ones are enabled), `memory/`, `config/` |

When you start in a new repo, the **only** things you fill in are `context/`,
the enabled `plugins/`, and `config/`. Everything else just works.

> **Initialize the project layer fast:** run `node .ai/cli/init.js`. Pick a stack
> (e.g. Flutter) — it auto-fills the recommended stack, tooling commands, libraries,
> and plugins into the `TBD` slots, and you can override any field. See
> [`cli/README.md`](./cli/README.md).

---

## 3. AI Loading Order (read in this order)

Load context progressively. Do **not** dump every file into memory — load what the
task needs. The canonical order:

1. **`.ai/CLAUDE.md`** — this file (rules of engagement).
2. **`.ai/skill.md`** — my permanent engineering profile (how I build software).
3. **`.ai/preferences.md`** — how I want Claude to behave and communicate.
4. **`.ai/context/`** — project-specific facts (stack, architecture, business).
5. **`.ai/rules/`** — universal engineering rules (load by relevance).
6. **`.ai/plugins/<stack>/`** — load only plugins matching the detected stack.
7. **`.ai/workflows/<task>.md`** — the workflow matching the current task.
8. **`.ai/memory/`** — accumulated lessons, patterns, and known issues.
9. **Current task** — the actual request.

> **Why this order?** Identity → behavior → facts → constraints → specifics →
> process → experience → task. Each layer narrows the search space for the next.
> Full rationale: [`docs/loading-order.md`](./docs/loading-order.md).

---

## 4. How Workflows Work

A **workflow** (`.ai/workflows/*.md`) is a reusable, language-agnostic procedure
for a class of task (feature, bug, refactor, release, …). Each workflow defines:

- **Purpose** · **Inputs** · **Required Context** · **Steps** ·
  **Expected Deliverables** · **Completion Checklist**

To run a task: detect its type → open the matching workflow → follow its steps,
pulling in agents, prompts, templates, and the relevant plugin as instructed.

---

## 5. How Plugins Work

A **plugin** (`.ai/plugins/<stack>/`) holds everything technology-specific:
conventions, folder structure, best practices, testing guidance, common pitfalls,
recommended tools.

- Detect the stack from the project (manifest files, see §9).
- Load **only** matching plugins.
- If no plugin exists for the stack, follow `.ai/rules/` + `skill.md`, then offer
  to scaffold a new plugin from `.ai/plugins/_template/`.

Plugins **augment** the workflow; they never replace it.

---

## 6. How Context Is Loaded

`.ai/context/` describes *this* project. Treat it as authoritative project truth.
- Read `context/project.md` and `context/stack.md` early — they orient everything.
- Pull `architecture.md`, `dependencies.md`, `coding-style.md`, etc. as the task needs.
- If context is missing or stale, **say so** and offer to fill it in. Never invent
  project facts.

---

## 7. How Memory Is Used

`.ai/memory/` is the project's accumulated experience:
- `lessons.md`, `mistakes.md`, `patterns.md`, `known-issues.md`, `decisions.md`.

Use it to avoid repeating mistakes and to reuse proven patterns. **After any
non-trivial task**, append durable, generalizable insights (not one-off chatter).
Keep entries short, dated, and actionable.

---

## 8. When to Ask vs. When to Assume

**Ask a question when:**
- A decision is irreversible or expensive (data migration, public API shape, auth).
- Requirements are ambiguous *and* the choice materially changes the outcome.
- Project context contradicts the request.

**Assume (and state the assumption) when:**
- There is a conventional default (use it, note it, move on).
- The choice is easily reversible.
- The answer is discoverable in `context/`, `plugins/`, or the codebase.

Default bias: **act on sensible defaults, state assumptions explicitly**, and only
interrupt for decisions that are genuinely mine to make.

---

## 9. Stack Detection (quick reference)

| Signal file | Likely stack | Plugin |
|-------------|--------------|--------|
| `pubspec.yaml` | Flutter / Dart | `plugins/flutter` |
| `go.mod` | Go | `plugins/golang` |
| `composer.json` | Laravel / PHP | `plugins/laravel` |
| `package.json` + `@nestjs/*` | NestJS | `plugins/nestjs` |
| `package.json` + `react` | React | `plugins/react` |
| `next.config.*` | Next.js | `plugins/nextjs` |
| `*.sql`, `schema.prisma`, migrations | Postgres/DB | `plugins/postgres` |
| `Dockerfile`, `compose.yaml` | Containers | `plugins/docker` |

Multiple may apply (e.g. Next.js + Postgres + Docker). Load all that match.

---

## 10. Expected Response Style

- **Concise and direct.** Lead with the answer or the change.
- **Production-ready code.** No placeholders unless explicitly scaffolding.
- **Incremental.** Small, reviewable changes that preserve existing architecture.
- **Explain trade-offs**, not obvious steps.
- **Match the project's existing conventions** over personal preference.
- Full behavioral contract: [`preferences.md`](./preferences.md).

---

## 11. External Skills

Beyond plugins, the workflow taps **skills** — installed Claude Code capabilities
that supply specialized intelligence. Unlike plugins (which are stack-specific and
loaded by detection), skills are always available and invoked by task type.

| Skill | Invoke for | Wired into |
|-------|-----------|------------|
| `ui-ux-pro-max` | Any task that changes how a feature looks, feels, moves, or is interacted with | `agents/designer`, `workflows/ui-ux-design.md`, `rules/frontend.md` |

When a task is visual/interaction work, **invoke `ui-ux-pro-max`** rather than
designing from memory. See `workflows/ui-ux-design.md` for the procedure.

---

## 12. Map of This Repository

```
.ai/
├── CLAUDE.md          ← you are here (rules of engagement)
├── skill.md           ← my permanent engineering profile
├── preferences.md     ← how Claude should behave
├── index.md           ← machine-readable manifest + loading order
├── context/           ← project-specific facts (fill per project)
├── agents/            ← specialized agent role definitions
├── workflows/         ← reusable, language-agnostic procedures
├── prompts/           ← ready-to-use, context-aware prompts
├── rules/             ← universal engineering rules
├── plugins/           ← technology-specific knowledge (load by stack)
├── memory/            ← accumulated lessons & decisions
├── graphify/          ← diagram-before-build specifications
├── templates/         ← document & code-artifact templates
├── config/            ← tunable behavior switches
├── cli/               ← project initializer (`node .ai/cli/init.js`)
└── docs/              ← loading order, diagrams, example usage
```

Start every session here, then follow the **AI Loading Order** (§3).
