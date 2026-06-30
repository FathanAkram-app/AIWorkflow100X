# Plugin: NestJS / TypeScript

**Detect by:** `package.json` with `@nestjs/*`
**Layer mapping:** domain → `src/<module>/domain`, application → `…/application`,
infrastructure → `…/infrastructure`, interface → `…/<module>.controller.ts`.

## 1. Coding Conventions
- TypeScript `strict: true`. Lint with ESLint, format with Prettier.
- Files `kebab-case.ts` with type suffix (`.controller.ts`, `.service.ts`, `.dto.ts`).
- Use DI everywhere; no manual `new` for providers.
- DTOs with `class-validator`; never trust raw request bodies.

## 2. Folder Structure
```
src/
├── <feature>/
│   ├── domain/             # entities, value objects, ports
│   ├── application/        # use-case services
│   ├── infrastructure/     # repositories, external clients
│   ├── dto/                # request/response DTOs
│   ├── <feature>.controller.ts
│   └── <feature>.module.ts
├── common/                 # guards, interceptors, filters, pipes
└── main.ts
test/                       # e2e specs
```

## 3. Best Practices
- [ ] One module per bounded context; export only what others need.
- [ ] Validate input with a global `ValidationPipe({ whitelist: true })`.
- [ ] Centralize errors with an exception filter → consistent envelope.
- [ ] AuthZ via Guards on protected routes; least privilege.
- [ ] Keep controllers thin; business logic in application services.
- [ ] Use config module + schema validation for env vars.

## 4. Testing Guidance
- Unit: Jest with the Nest testing module; mock providers via DI.
- E2E: `supertest` against the built app (`test/*.e2e-spec.ts`).
- Command: `npm test`, `npm run test:e2e`.

## 5. Common Pitfalls
- ⚠️ Circular module dependencies → use `forwardRef` sparingly; rethink boundaries.
- ⚠️ Skipping `whitelist`/`forbidNonWhitelisted` → mass-assignment via DTOs.
- ⚠️ Business logic in controllers → move to services.
- ⚠️ Unawaited promises → enable `no-floating-promises` lint rule.

## 6. Recommended Tools
- Run: `npm run start:dev` · Build: `npm run build`
- Lint/format: `eslint`, `prettier` · Test: `jest`
- Libraries: `class-validator`, `@nestjs/config`, TypeORM/Prisma, `@nestjs/swagger`.
