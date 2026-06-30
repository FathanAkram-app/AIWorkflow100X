# Workflow: UI/UX Design

## Purpose
Design, implement, or review a user interface so it reaches production-quality
look, feel, motion, and usability — driven by the `ui-ux-pro-max` skill, not taste.

## When to use
Any task that changes how a feature **looks, feels, moves, or is interacted with**:
new pages/screens, components, style/color/type/spacing decisions, navigation,
animation, responsive behavior, or a UI quality/accessibility review. For a full
feature, this workflow runs as the design step inside `feature-development.md`.

## Inputs
- The screen/component/flow to build or review + its product type
- Brand, platform (web/iOS/Android), and accessibility constraints (or "none")

## Required Context
- `rules/frontend.md`, `context/project.md`, `context/coding-style.md`
- Active `plugins/<stack>/` (React, Next.js, Flutter, …) for implementation syntax
- `memory/patterns.md` for established design-system decisions

## Steps
1. **Frame.** Identify product type, target stack, and constraints. → `agents/designer`
2. **Invoke `ui-ux-pro-max`.** Query the skill for style, color palette, font
   pairing, layout, and the relevant UX guidelines for this product type. → `agents/designer`
3. **Decide, by priority.** Lock decisions in the skill's order: Accessibility →
   Touch/Interaction → Performance → Style → Layout → Typography/Color → Animation
   → Forms → Navigation → Charts. Record tokens (color/type/spacing). → `agents/designer`
4. **Spec all states.** loading / empty / error / success / partial / disabled,
   plus motion and responsive breakpoints.
5. **Implement** in the active stack, mapping the spec to the plugin's conventions
   and existing design system. → `agents/developer`
6. **Design review.** Re-run the skill's guideline check on the result; rank
   findings by priority with file:line + fix. → `agents/designer`
7. **Record memory.** Append durable design-system decisions to `.ai/memory/`.

## Expected Deliverables
- A concrete design spec (style + tokens + states + motion + responsive rules).
- Implemented UI matching the spec and the project's design system.
- A ranked design-review pass with concrete fixes.
- Memory updates for any reusable design decision.

## Completion Checklist
- [ ] `ui-ux-pro-max` invoked; decisions trace to its guidelines, not memory.
- [ ] Accessibility baselines met (contrast ≥ 4.5:1, focus, reduced-motion).
- [ ] Touch targets ≥ 44×44px with ≥ 8px spacing (where applicable).
- [ ] All UI states handled (loading/empty/error/success/partial).
- [ ] Semantic tokens used; SVG icons (no emoji); no gray-on-gray.
- [ ] Responsive / no horizontal scroll; motion respects reduced-motion.
- [ ] Matches existing design system and conventions.
- [ ] Memory updated if a design decision is reusable.
