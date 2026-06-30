# Plugin: Flutter / Dart

**Detect by:** `pubspec.yaml` (with `flutter:` under dependencies)
**Layer mapping:** domain → `lib/domain`, application → `lib/application`,
infrastructure → `lib/infrastructure`, interface (UI) → `lib/presentation`,
cross-cutting → `lib/core`.

## 1. Coding Conventions
- Files `snake_case.dart`; types `PascalCase`; members/vars `camelCase`.
- Target the current stable SDK; null-safety is mandatory. Use Dart 3 features:
  `sealed`/`final` classes, records, pattern matching, exhaustive `switch` expressions.
- Format with `dart format .`; lint with `flutter analyze` over `flutter_lints` or
  `very_good_analysis`; auto-fix with `dart fix --apply`.
- Prefer `const` constructors; mark value models `@immutable` or generate with `freezed`.
- Keep `build()` pure and cheap — no I/O, no business logic, no heavy allocation.
- Prefer composition: many small widgets over one large one. Extract *widgets*,
  not `Widget`-returning helper methods (the latter skip `const`/rebuild benefits).
- Touch `BuildContext` (`Theme`, `MediaQuery`, navigation) only at the edges; pass
  plain data inward.

## 2. Folder Structure
```
lib/
├── domain/            # entities, value objects, failures — pure Dart, no Flutter import
├── application/       # use cases, notifiers/blocs, ports (abstract repos)
├── infrastructure/    # repository impls, datasources, DTOs, mappers
├── presentation/      # pages, widgets, view models / controllers
└── core/              # di, router, theme, env, errors, result, utils
test/                  # mirrors lib/ (unit + widget)
integration_test/      # end-to-end / on-device flows
```
- Dependencies point inward: `presentation → application → domain`;
  `infrastructure` implements `domain`/`application` ports.
- `domain/` must never import `package:flutter/*`.

## 3. Best Practices
- [ ] Pick one state solution (Riverpod **or** Bloc) and stay consistent; prefer
  code-gen (`@riverpod`, `bloc`) to cut boilerplate.
- [ ] Model UI state as an explicit union (loading/empty/error/data) with `sealed`
  classes or `freezed`; render it via an exhaustive `switch`.
- [ ] Separate UI from logic — widgets read state and emit intents, never compute it.
- [ ] Inject dependencies via providers / `get_it`; no hand-rolled global singletons.
- [ ] `const` wherever possible; give list items stable `Key`s; use `ListView.builder`
  for long/lazy lists.
- [ ] Guard async gaps: `if (!context.mounted) return;` after every `await` that
  precedes a `context` use.
- [ ] Dispose every controller, `StreamSubscription`, `AnimationController`, focus
  node, and text controller.
- [ ] Keep secrets/env out of source: use `--dart-define` / `--dart-define-from-file`
  and build flavors.
- [ ] Localize user-facing strings (`flutter gen-l10n`); never hardcode copy in widgets.
- [ ] After editing `freezed`/`json`/Riverpod annotations, run
  `dart run build_runner build --delete-conflicting-outputs`.

## 4. Testing Guidance
- Unit + widget: `flutter test`; one logical assertion per test; `pumpWidget` +
  `WidgetTester` for UI, then `await tester.pumpAndSettle()`.
- State: test notifiers/blocs in isolation (`bloc_test` for blocs); assert emitted
  states, not internals.
- Mock at seams with `mocktail` (register fallback values for custom argument types).
- Golden tests for critical/visual widgets (`alchemist` or `matchesGoldenFile`);
  refresh with `--update-goldens`.
- Integration / e2e in `integration_test/` (add `patrol` for native interactions).
- Command: `flutter test --coverage` → `coverage/lcov.info`.

## 5. Common Pitfalls
- ⚠️ Heavy work in `build()` → move to providers/use cases; memoize derived values.
- ⚠️ `setState` rebuilding a large subtree → push state down, split widgets, add `const`.
- ⚠️ `BuildContext` used across an `await` → guard with `if (!context.mounted) return;`.
- ⚠️ Undisposed controllers/streams → leaks and "setState after dispose" crashes.
- ⚠️ Non-exhaustive state handling → forgotten loading/error UI; sealed unions + `switch`
  make it a compile-time error instead.
- ⚠️ Array-index `Key`s in dynamic lists → wrong item reused on reorder; use stable ids.
- ⚠️ Heavy compute/JSON on the UI isolate → jank; offload with `compute()` / `Isolate.run`.
- ⚠️ Swallowing errors in `try/catch` → surface typed failures (`Result`/sealed) and
  log with context.

## 6. Recommended Tools
- Run: `flutter run` (`--flavor`, `--dart-define-from-file=env.json`) ·
  Build: `flutter build <apk|appbundle|ipa|web>`
- Quality: `flutter analyze` · `dart format .` · `dart fix --apply`
- Codegen: `dart run build_runner build --delete-conflicting-outputs`
- Inspect: `flutter doctor`, `flutter devices`, DevTools
- Libraries: state `riverpod`/`flutter_bloc`; models `freezed` + `json_serializable`;
  DI `get_it`/`injectable`; routing `go_router`; HTTP `dio`/`retrofit`;
  result/FP `fpdart`; test `mocktail`/`bloc_test`/`patrol`/`alchemist`.