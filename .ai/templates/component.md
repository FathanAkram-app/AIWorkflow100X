# Code Skeleton: UI Component

> Language/framework-agnostic. Defer syntax to the react/flutter/etc. plugin.
> A component renders state and emits events. Keep it focused and predictable.

## Responsibilities
- Render UI from props/inputs + local UI state.
- Handle all visual states: loading, empty, error, success, disabled.
- Emit events/callbacks; do not own business logic or remote calls directly.
- Be accessible (semantics, labels, keyboard, focus, contrast).

## Must NOT
- Fetch data or contain business rules (lift to a hook/view-model/container).
- Duplicate the source of truth (derive instead).
- Hardcode strings that should be localized (if i18n is in scope).

## Skeleton
```
Component <Name>(props / inputs):
    inputs:   data, isLoading, error, callbacks (onAction)
    states:   loading -> skeleton
              error   -> error view + retry
              empty   -> empty view
              success -> render data
    a11y:     role/labels, focus order, keyboard handlers
    render:   pure function of (inputs, local UI state)
```

## Checklist
- [ ] Presentational; logic/data lifted to container/hook/view-model.
- [ ] All UI states handled.
- [ ] Accessible by default.
- [ ] Memoized only where measured to matter.
- [ ] Behavior tested via the rendered output, not internals.
