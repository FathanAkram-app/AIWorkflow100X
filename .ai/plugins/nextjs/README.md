# Plugin: Next.js

**Detect by:** `next.config.*`
**Note:** Builds on the [react](../react/README.md) plugin — load both.

## 1. Coding Conventions
- App Router by default; Server Components unless interactivity is needed.
- Mark Client Components explicitly with `"use client"` (keep them at the leaves).
- TypeScript `strict`; ESLint with `next/core-web-vitals`.
- Co-locate route files: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`.

## 2. Folder Structure
```
app/
├── (group)/<route>/page.tsx
├── layout.tsx, loading.tsx, error.tsx
├── api/<route>/route.ts        # route handlers
src/
├── features/, components/, lib/, services/   # as in react plugin
```

## 3. Best Practices
- [ ] Fetch data in Server Components; pass minimal props to Client Components.
- [ ] Use `loading.tsx`/Suspense for streaming; `error.tsx` for boundaries.
- [ ] Choose caching deliberately (`fetch` cache, `revalidate`, `dynamic`).
- [ ] Server Actions for mutations; validate input server-side.
- [ ] Keep secrets server-only; never expose via `NEXT_PUBLIC_*`.
- [ ] Optimize images with `next/image`; fonts with `next/font`.

## 4. Testing Guidance
- Component tests with RTL; e2e with Playwright for routing/SSR flows.
- Test route handlers as functions; mock data sources at the boundary.

## 5. Common Pitfalls
- ⚠️ Marking too much `"use client"` → loses SSR benefits, bloats bundle.
- ⚠️ Leaking secrets through `NEXT_PUBLIC_` or into client components.
- ⚠️ Misunderstanding caching → stale or over-fetched data.
- ⚠️ Calling server-only code from client components.

## 6. Recommended Tools
- Run: `next dev` · Build: `next build` · Start: `next start`
- Lint: `next lint` · Test: `vitest` + `playwright`
- Libraries: TanStack Query (client data), Zod (validation), Prisma/Drizzle (data).
