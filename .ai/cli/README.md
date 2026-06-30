# cli/ — Project Initializer

> **Purpose:** Fill the per-project `TBD` slots in the `.ai/` **project layer** from
> a single stack pick. You choose a stack (or it auto-detects one); the CLI fills the
> recommended best-practice stack, tooling commands, libraries, and plugins — and
> you can change any field before it writes. Zero dependencies (Node built-ins only).

## Run it

```bash
node .ai/cli/init.js                 # interactive — auto-detects the stack
node .ai/cli/init.js --stack nextjs  # preselect a stack
node .ai/cli/init.js --yes           # accept all recommendations, no prompts
node .ai/cli/init.js --list          # list available stacks
node .ai/cli/init.js --force         # overwrite files that are already filled
node .ai/cli/init.js --help
```

## What it does

1. **Detects** the stack from the target repo's manifest (`pubspec.yaml`, `go.mod`,
   `composer.json`, `package.json` deps, `next.config.*`) and pre-selects it.
2. **Applies a recipe** (`stacks.json`) — fills the whole stack table, tooling
   commands, recommended libraries, and the companion plugins to enable.
3. **Lets you change** any field in a review step (press a number to edit, Enter to
   accept). Project name defaults to the folder; repository is read from `git`.
4. **Writes** the project layer only:
   - `context/stack.md` — regenerated (stack table, plugins, tooling commands, env)
   - `context/dependencies.md` — regenerated (recommended library table)
   - `context/project.md` — name / description / repository patched (other TBDs kept)
   - `config/config.yml` — `plugins.active` patched (rest untouched)

It never touches the workflow core (agents, workflows, rules, prompts, templates).

## Stacks

`flutter`, `nextjs`, `react`, `nestjs`, `golang`, `laravel`.

## Adding / editing a stack

Everything is data-driven — edit [`stacks.json`](./stacks.json). Each recipe has:
`label`, `detect` (manifest files), `detectPackageJson` (deps to look for),
`plugins`, `rows` (the stack table), `commands`, `env`, and `dependencies`. Row keys
must match the rows in `context/stack.md`. Recommended versions are best-practice
defaults — keep them current; the user can always override at the review step.
