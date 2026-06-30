# Rules: Frontend (Universal)

> Language/framework-agnostic UI rules. React/Flutter/etc. specifics → plugins.
>
> **For any visual/interaction work, invoke the `ui-ux-pro-max` skill** (see
> `agents/designer` and `workflows/ui-ux-design.md`). These rules are the floor;
> the skill provides the style, token, layout, and UX-guideline decisions.

## Structure
- [ ] Separate presentation from logic/state; keep components focused.
- [ ] Co-locate component, styles, and tests.
- [ ] Lift state only as high as needed; avoid global state by default.
- [ ] Derive state; don't duplicate the source of truth.

## UX & Accessibility
- [ ] Handle all UI states: loading, empty, error, success, partial.
- [ ] Accessible by default: semantics, labels, focus order, keyboard nav, contrast.
- [ ] Respect reduced-motion and platform conventions.
- [ ] Validate input with clear, specific, inline error messages.

## Performance
- [ ] Avoid unnecessary re-renders/rebuilds; memoize intentionally.
- [ ] Lazy-load heavy routes/assets; budget bundle/asset size.
- [ ] Optimize images and lists (virtualization for long lists).

## Data & State
- [ ] Treat the network as unreliable: loading/error/retry everywhere.
- [ ] Never trust client-side validation for security — re-validate server-side.
- [ ] Keep secrets/keys out of the client bundle.

## Quality
- [ ] Component tests for behavior; visual/interaction states covered.
- [ ] No hardcoded strings that should be localized (if i18n is in scope).
