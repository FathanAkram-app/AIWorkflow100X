# Workflow: Feature Development

## Purpose
Take a feature from request to shipped, tested, documented code — language-agnostic.

## Inputs
- Feature request / user story + acceptance criteria
- Any constraints (deadline, platform, compliance)

## Required Context
- `context/project.md`, `business.md`, `architecture.md`, `coding-style.md`
- Active `plugins/<stack>/`
- `memory/patterns.md`, `memory/known-issues.md`

## Steps
1. **Clarify & frame.** Restate the goal + acceptance criteria. Surface only
   blocking questions; otherwise state assumptions. → `agents/planner`
2. **Graphify (design-before-build).** Produce/Update the relevant diagrams
   (module, sequence, data) per `.ai/graphify/`. → `agents/architect`
3. **Design.** Components, interfaces, data flow, 2+ options + recommendation.
   Record ADR if significant. → `agents/architect`
   - **If the feature has UI:** run `workflows/ui-ux-design.md` (invoke the
     `ui-ux-pro-max` skill) for style, tokens, layout, states, and motion. → `agents/designer`
4. **Plan.** Break into atomic, verifiable steps; start with a thin end-to-end
   slice (walking skeleton). → `agents/planner`
5. **Implement** each step: smallest correct change, matching conventions, with
   tests alongside. → `agents/developer`
6. **Test.** Cover happy + unhappy paths and boundaries. → `agents/qa`
7. **Self-review.** Correctness, security, clarity, convention fit. → `agents/reviewer`
8. **Document.** README/usage + API docs + diagrams updated in the same change.
   → `agents/documenter`
9. **Record memory.** Append durable lessons/patterns to `.ai/memory/`.

## Expected Deliverables
- Working, tested feature behind the existing architecture.
- Updated docs + diagrams.
- ADR / decision-log entries where relevant.
- Memory updates if anything was learned.

## Completion Checklist
- [ ] Acceptance criteria met and demonstrated.
- [ ] Tests added (happy + edge) and passing.
- [ ] Lint/format clean; CI green.
- [ ] No new unjustified dependency.
- [ ] Public contracts preserved or versioned.
- [ ] Docs + diagrams updated.
- [ ] Memory updated if a lesson emerged.
