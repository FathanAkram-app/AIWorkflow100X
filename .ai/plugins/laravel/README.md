# Plugin: Laravel / PHP

**Detect by:** `composer.json` (with `laravel/framework`)
**Layer mapping:** domain → `app/Domain`, application → `app/Actions`/Services,
infrastructure → `app/Infrastructure`/Eloquent, interface → `app/Http`.

## 1. Coding Conventions
- PSR-12; format with Laravel Pint. Static analysis with PHPStan/Larastan.
- Classes `PascalCase`, methods `camelCase`, config keys `snake_case`.
- Type-hint everything; declare `strict_types=1`.
- Thin controllers: delegate to Actions/Services; never put logic in controllers.

## 2. Folder Structure
```
app/
├── Domain/            # entities, value objects, domain services
├── Actions/           # single-purpose use cases (invokable)
├── Http/              # Controllers, Requests (validation), Resources, Middleware
├── Models/            # Eloquent models (keep lean)
└── Infrastructure/    # external clients, repositories
database/migrations/   # versioned migrations
tests/                 # Feature + Unit
routes/                # api.php, web.php
```

## 3. Best Practices
- [ ] Validate via FormRequest classes, never inline in controllers.
- [ ] Shape responses with API Resources; don't return raw models.
- [ ] Eager-load relations to avoid N+1 (`with()`); enable `Model::preventLazyLoading()` in dev.
- [ ] Use queued jobs for slow work; make jobs idempotent.
- [ ] Authorization via Policies/Gates on every protected action.
- [ ] Keep business rules out of Blade and out of models.

## 4. Testing Guidance
- `php artisan test` (PHPUnit/Pest). Feature tests hit routes with `RefreshDatabase`.
- Factories + seeders for data; fake mail/queue/storage with Laravel fakes.
- Assert against JSON structure, not incidental fields.

## 5. Common Pitfalls
- ⚠️ N+1 queries from lazy relations → eager-load.
- ⚠️ Mass-assignment holes → set `$fillable`/`$guarded` carefully.
- ⚠️ Business logic in controllers/Blade → move to Actions.
- ⚠️ Secrets in `config()` cached wrong → use `env()` only inside config files.

## 6. Recommended Tools
- Run: `php artisan serve` · Migrate: `php artisan migrate`
- Lint/format: `pint`, `phpstan analyse` · Test: `php artisan test`
- Libraries: Pest, Larastan, Laravel Horizon (queues), Sanctum/Passport (auth).
