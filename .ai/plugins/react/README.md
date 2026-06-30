# Plugin: React

**Detect by:** `package.json` with `react` (and not `next`)
**Layer mapping:** UI → `components`, state/use-cases → `features`/hooks,
infrastructure → `services`/`api`, domain types → `types`/`models`.

## 1. Coding Conventions
- TypeScript `strict`. Function components + hooks only.
- Components `PascalCase`, hooks `useCamelCase`, files match component name.
- Lint with ESLint (`react-hooks` rules), format with Prettier.
- Keep components pure; side effects only in `useEffect`/event handlers.

## 2. Folder Structure
```
src/
├── features/<feature>/   # components, hooks, api, types for one feature
├── components/           # shared/presentational components
├── hooks/                # shared hooks
├── services/             # api clients, infra
├── lib/                  # utils, config
└── app/                  # routing, providers, entry
```

## 3. Best Practices
- [ ] Lift state only as needed; prefer server-state libs (TanStack Query) over manual fetch.
- [ ] Derive state; never duplicate the source of truth.
- [ ] Memoize intentionally (`useMemo`/`useCallback`/`React.memo`) — measure first.
- [ ] Handle every UI state: loading/empty/error/success.
- [ ] Keep effects minimal; list correct dependencies; clean up subscriptions.
- [ ] Accessibility: semantic elements, labels, keyboard nav, focus management.

## 4. Testing Guidance
- React Testing Library + Vitest/Jest; test behavior via the DOM, not internals.
- `msw` to mock network at the boundary.
- Avoid testing implementation details (state, prop names).

## 5. Common Pitfalls
- ⚠️ Missing/incorrect effect deps → stale closures or infinite loops.
- ⚠️ Over-memoization adding complexity with no measured gain.
- ⚠️ Storing derived data in state → desync bugs.
- ⚠️ Keys using array index in dynamic lists → reconciliation bugs.

## 6. Recommended Tools
- Run: `npm run dev` (Vite) · Build: `npm run build`
- Lint/format: `eslint`, `prettier` · Test: `vitest`
- Libraries: TanStack Query, React Router, Zustand/Redux Toolkit (if needed), RTL, msw.
