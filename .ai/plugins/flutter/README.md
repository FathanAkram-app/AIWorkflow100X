# Plugin: Flutter / Dart

**Detect by:** `pubspec.yaml`
**Layer mapping:** domain → `lib/domain`, application → `lib/application`,
infrastructure → `lib/infrastructure`, interface (UI) → `lib/presentation`.

## 1. Coding Conventions
- Files `snake_case.dart`; classes `PascalCase`; members/vars `camelCase`.
- Format with `dart format`; lint with `flutter analyze` + `flutter_lints`/`very_good_analysis`.
- Prefer `const` constructors; mark immutable models `@immutable`/`freezed`.
- Avoid logic in `build()`; keep widgets small and composable.

## 2. Folder Structure
```
lib/
├── domain/            # entities, value objects, failures (pure Dart)
├── application/       # use cases, state notifiers/blocs, ports
├── infrastructure/    # repositories impl, datasources, dtos, mappers
├── presentation/      # pages, widgets, view models
└── core/              # di, router, theme, errors, utils
test/                  # mirrors lib/
```

## 3. Best Practices
- [ ] Pick one state management approach (Riverpod or Bloc) and stay consistent.
- [ ] Separate UI from business logic; widgets render state, don't compute it.
- [ ] Use dependency injection (`get_it`/Riverpod providers); no global singletons by hand.
- [ ] Model all UI states explicitly: loading/empty/error/data (sealed/`freezed` unions).
- [ ] `const` everywhere possible to cut rebuilds; use keys correctly in lists.
- [ ] Handle async with proper cancellation and `mounted` checks.

## 4. Testing Guidance
- Unit/widget: `flutter test`. Golden tests for critical UI.
- Integration: `integration_test` package.
- Mock with `mocktail`; test notifiers/blocs in isolation.
- Command: `flutter test --coverage`.

## 5. Common Pitfalls
- ⚠️ Heavy work in `build()` → move to providers/memoize.
- ⚠️ `setState` rebuilding large trees → split widgets, push state down.
- ⚠️ Using `BuildContext` after an await → guard with `if (!context.mounted) return;`.
- ⚠️ Forgetting to dispose controllers/streams → leaks.

## 6. Recommended Tools
- Run: `flutter run` · Build: `flutter build <target>`
- Lint/format: `flutter analyze`, `dart format .`
- Libraries: `riverpod`/`flutter_bloc`, `freezed`, `get_it`, `dio`, `go_router`, `mocktail`.
