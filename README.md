# AIWorkflow100X — An Open-Source AI Engineering Workflow for Claude Code

> A portable, language-agnostic AI engineering workflow for Claude Code. Copy the
> [`.ai/`](./.ai/) folder into any project and Claude immediately understands a
> consistent, production-grade engineering process.
> **Open source — free to use, fork, and adapt.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#contributing)

## What this is
A reusable, open-source AI workflow that gives Claude Code a **consistent engineering
process** on any project — Flutter, React, Next.js, Laravel, NestJS, Go, Rust,
Python, Java, Kotlin, Swift, desktop, APIs, microservices, monoliths.

It started as one engineer's personal workflow; it's published so anyone can copy
it, adapt the `context/` and `plugins/` to their stack, and get the same
disciplined process. Fork it and make it yours.

**The workflow never changes.** Only two things change per project:
- `.ai/context/` — facts about *this* project.
- `.ai/plugins/` — which technology plugins are active.

## How to use it in a project
1. **Copy** the `.ai/` folder (and the root `CLAUDE.md` pointer) into the target repo.
2. **Fill context:** edit `.ai/context/project.md` and `.ai/context/stack.md`
   (the rest as needed).
3. **Enable plugins:** set `plugins.active` in `.ai/config/config.yml` to the
   stacks in use (e.g. `[nextjs, react, postgres, docker]`).
4. **Work:** open a `.ai/prompts/*` prompt (e.g. `create-feature.md`), fill the
   blanks, and let Claude follow the loading order + matching workflow.

That's it. Claude reads `CLAUDE.md` → `.ai/CLAUDE.md` and takes over from there.

## Layout
```
.ai/
├── CLAUDE.md        entry point — rules of engagement
├── skill.md         my permanent engineering profile
├── preferences.md   how Claude should behave
├── index.md         machine-readable manifest + loading order
├── context/         project facts (fill per project)        ← changes
├── agents/          12 specialized agent roles
├── workflows/       10 language-agnostic procedures
├── prompts/         14 ready-to-use, context-aware prompts
├── rules/           universal engineering rules
├── plugins/         tech-specific knowledge (load by stack)  ← changes
├── memory/          accumulated lessons & decisions          ← grows
├── graphify/        diagram-before-build specifications
├── templates/       document & code-artifact templates
├── config/          tunable behavior switches                ← changes
└── docs/            loading order, diagrams, example usage
```

## Key ideas
- **AI loading order** (`.ai/CLAUDE.md` §3, rationale in `docs/loading-order.md`):
  identity → behavior → facts → rules → stack → workflow → memory → task.
- **Two layers:** an immutable core, a per-project layer. See `docs/diagrams.md`.
- **Graphify first:** diagram before building (`.ai/graphify/`).
- **Memory:** Claude records durable lessons in `.ai/memory/` to improve over time.

## Proof it's stack-agnostic
`docs/example-usage.md` builds the same feature in Flutter, Go/Fiber, Laravel, and
NestJS — same steps, same agents, same checklist; only the plugin and context differ.

## Maintaining this boilerplate
- Improve the **core** (`workflows/`, `agents/`, `rules/`, `templates/`) here, then
  re-copy `.ai/` into projects — or symlink it.
- Add a stack by copying `.ai/plugins/_template/` to `.ai/plugins/<stack>/`.
- Keep technology names **out** of the core — they belong only in plugins.

## Contributing
Contributions are welcome — especially **new plugins** for additional stacks and
improvements to the core workflow.

1. Fork the repo and create a branch (`feat/<stack>-plugin` or `feat/<improvement>`).
2. For a new plugin, copy `.ai/plugins/_template/` and fill all six sections.
3. Keep the **core language-agnostic** — never hardcode a technology outside `plugins/`.
4. Open a PR describing the change and how you verified it.

See `.ai/rules/git.md` for commit/PR conventions used here.

## License
Released under the [MIT License](./LICENSE). Use it, fork it, adapt it freely.
