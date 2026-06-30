# docs/example-usage.md — One Workflow, Many Stacks

The whole point: **the workflow never changes.** Below, the *same*
`feature-development` workflow builds the *same* feature — "Export user data as
CSV" — in four stacks. Only the **plugin** and **context** differ. The steps,
agents, rules, and checklist are identical.

> The invariant steps (every example): clarify → graphify → design → plan →
> implement → test → review → document → record memory.
> What changes: the active plugin, `context/stack.md`, and the idioms applied.

---

## Setup is always the same
1. Copy `.ai/` into the project.
2. Fill `context/project.md`, `context/stack.md`, set `config.yml → plugins.active`.
3. Use the `create-feature` prompt. Claude detects the stack and loads the plugin.

---

## A) Flutter (mobile)
- **Detected by:** `pubspec.yaml` → loads `plugins/flutter`.
- **Graphify:** sequence diagram `Button → Provider → Repository → API`.
- **Design (architect):** add use case in `lib/application`, repo in
  `lib/infrastructure`, a screen state in `lib/presentation`.
- **Implement (developer, flutter idioms):** Riverpod notifier exposing
  `AsyncValue<ExportState>`; `freezed` union for loading/error/data; `dio` call;
  save file via platform channel/`share_plus`.
- **Test (qa):** `flutter test` — widget test for the button states, unit test for
  the notifier with a `mocktail` fake repo.
- **Checklist:** identical to `feature-development.md`.

## B) Go (Fiber API)
- **Detected by:** `go.mod` (+ Fiber dep) → loads `plugins/golang`.
- **Graphify:** API flow `GET /v1/users/{id}/export → handler → usecase → repo → DB`.
- **Design (architect):** `internal/app` use case `ExportUser`, `internal/infra`
  repo, `internal/transport` Fiber handler.
- **Implement (developer, Go idioms):** `ctx`-aware handler, stream CSV to the
  response writer, wrap errors with `%w`, return structured error envelope.
- **Test (qa):** `go test ./... -race` — table-driven usecase test with a fake
  repo; `httptest`/Fiber test for the handler.
- **Checklist:** identical.

## C) Laravel (web API)
- **Detected by:** `composer.json` → loads `plugins/laravel`.
- **Graphify:** same API-flow sequence diagram.
- **Design (architect):** an invokable Action `ExportUserData`, a FormRequest for
  validation, an API Resource for the response, a queued job if the export is large.
- **Implement (developer, Laravel idioms):** thin controller → Action; eager-load
  relations (no N+1); stream CSV via a `StreamedResponse`; Policy authorizes access.
- **Test (qa):** `php artisan test` — Feature test hitting the route with
  `RefreshDatabase`, asserting headers + CSV content; authorization test.
- **Checklist:** identical.

## D) NestJS (TypeScript API)
- **Detected by:** `package.json` + `@nestjs/*` → loads `plugins/nestjs`.
- **Graphify:** same API-flow sequence diagram.
- **Design (architect):** `users` module — `ExportUserService` (application),
  repository (infrastructure), controller (interface), DTO with `class-validator`.
- **Implement (developer, Nest idioms):** Guard for authz, global `ValidationPipe`,
  service streams CSV, exception filter maps domain errors to the envelope.
- **Test (qa):** `jest` unit test for the service (mock repo via DI) +
  `supertest` e2e for the endpoint.
- **Checklist:** identical.

---

## What actually differed
| Aspect | Flutter | Go/Fiber | Laravel | NestJS |
|--------|---------|----------|---------|--------|
| Plugin loaded | flutter | golang | laravel | nestjs |
| Layer layout | lib/* | internal/* | app/* | src/<module>/* |
| Validation | freezed/guards | manual + ctx | FormRequest | class-validator |
| Test command | `flutter test` | `go test` | `artisan test` | `jest`/e2e |
| Idioms | Riverpod/dio | ctx/`%w` | Actions/Resources | DI/Guards |

## What stayed identical
- The 9 workflow steps and their order.
- The agents invoked (architect → planner → developer → qa → reviewer → documenter).
- The universal `rules/` (validate at boundary, structured errors, tests for logic).
- Graphify-before-build, the completion checklist, and the memory step.

> **Conclusion:** To support a new stack (Rust, Kotlin, Swift, …), add **one
> plugin** and fill **context**. Touch nothing in the core. That is the design
> goal, demonstrated.
