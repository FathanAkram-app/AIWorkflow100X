# plugins/ — Technology-Specific Knowledge

> **Purpose:** Everything that *is* tied to a language/framework lives here — and
> **nowhere else**. The core workflow stays clean and portable; plugins make it
> concrete. Load only the plugin(s) matching the detected stack.

## Rule of the boundary
- ✅ In a plugin: idioms, folder layout, framework gotchas, test tooling, lint setup.
- ❌ Never in the core (`workflows/`, `agents/`, `rules/`, `skill.md`): a tech name.

## Available plugins
| Plugin | Stack | Detect by |
|--------|-------|-----------|
| [flutter](./flutter/README.md) | Flutter / Dart | `pubspec.yaml` |
| [golang](./golang/README.md) | Go | `go.mod` |
| [laravel](./laravel/README.md) | Laravel / PHP | `composer.json` |
| [nestjs](./nestjs/README.md) | NestJS / TS | `package.json` + `@nestjs/*` |
| [react](./react/README.md) | React | `package.json` + `react` |
| [nextjs](./nextjs/README.md) | Next.js | `next.config.*` |
| [postgres](./postgres/README.md) | PostgreSQL | `*.sql`, migrations |
| [docker](./docker/README.md) | Containers | `Dockerfile`, `compose.yaml` |

## Each plugin contains
1. **Coding conventions** · 2. **Folder structure** · 3. **Best practices** ·
4. **Testing guidance** · 5. **Common pitfalls** · 6. **Recommended tools**.

## Adding a plugin
Copy [`_template/README.md`](./_template/README.md) to `plugins/<stack>/README.md`,
fill the six sections, and register it in `context/stack.md`. Don't touch the core.
