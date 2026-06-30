# CLAUDE.md — Repository Entry Point

> This is a thin pointer. The full AI Operating System lives in [`.ai/`](./.ai/).

**Claude: before doing anything in this repository (or any repository this `.ai/`
folder has been copied into), read [`.ai/CLAUDE.md`](./.ai/CLAUDE.md) first.**

That file defines the loading order, the workflows, the agents, the rules, and how
this personal AI workflow operates. Everything else flows from it.

## TL;DR for Claude

1. Read `.ai/CLAUDE.md` (the real entry point).
2. Follow the **AI Loading Order** defined there.
3. Load only the plugin(s) that match the detected project stack.
4. Pick the workflow that matches the task.
5. Use the agents, prompts, templates, and rules as defined.
6. Record durable lessons in `.ai/memory/`.

## What this repository is

A **portable, language-agnostic AI engineering workflow** — a personal "AI
Operating System" meant to be copied into any software project so Claude Code
immediately knows how I work.

The **workflow never changes**. Only `.ai/context/` (project facts) and
`.ai/plugins/` (technology specifics) change per project.
