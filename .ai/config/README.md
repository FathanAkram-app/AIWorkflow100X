# config/ — Tunable Behavior

> **Purpose:** Per-project switches that adjust *how* Claude applies the workflow,
> without changing the workflow itself. Edit [`config.yml`](./config.yml) per
> project. Defaults match `preferences.md`; this file overrides them locally.

## How it's used
At the start of a session, Claude reads `config.yml` and adapts:
- verbosity, code completeness, refactor scope, dependency policy,
- documentation depth, testing requirements, review strictness, question threshold,
- which plugins are active.

When `config.yml` and `preferences.md` disagree, **`config.yml` wins** (it's
project-local). When `config.yml` and `context/coding-style.md` disagree on a code
matter, the coding-style file wins.

## Options reference
| Key | Values | Effect |
|-----|--------|--------|
| `response.style` | terse / standard / detailed | Explanation length |
| `code.completeness` | scaffold / production | Stubs allowed vs. fully done |
| `code.refactor_scope` | minimal / moderate / aggressive | How far refactors may reach |
| `dependencies.policy` | conservative / balanced / open | Bar for adding deps |
| `docs.level` | minimal / standard / thorough | How much documentation |
| `testing.requirement` | none / logic-and-fixes / strict-tdd | When tests are mandatory |
| `review.strictness` | relaxed / standard / strict | Reviewer threshold |
| `questions.threshold` | low / medium / high | How readily Claude asks vs. assumes |
| `plugins.active` | list | Which plugins to load |
| `architecture.style` | as-detected / <override> | Force an architecture mental model |
