# Workflow: Refactoring

## Purpose
Improve internal structure **without changing observable behavior**.

## Inputs
- The target code/module and the motivation (readability, coupling, prep for feature)
- Definition of the behavior that must remain identical

## Required Context
- `context/coding-style.md`, `architecture.md`, active `plugins/<stack>/`
- Existing tests covering the target

## Steps
1. **Establish a safety net.** Ensure tests cover current behavior; add
   characterization tests if coverage is thin. → `agents/qa`
2. **Define invariants.** Explicitly list the behavior that must not change.
3. **Refactor in small steps.** One transformation at a time; keep green between
   steps. → `agents/developer`
4. **Re-run tests after every step.** Never batch risky changes.
5. **Review.** Confirm no behavior/contract drift; structure genuinely improved.
   → `agents/reviewer`
6. **Update docs/diagrams** if structure changed visibly.

## Expected Deliverables
- Behavior-preserving change with the same passing tests.
- Improved structure (clearer names, lower coupling, removed duplication/dead code).
- Updated diagrams if module boundaries moved.

## Completion Checklist
- [ ] No public behavior or contract changed.
- [ ] Tests unchanged in intent and still green.
- [ ] Each step was individually reversible.
- [ ] Measurable improvement (complexity/duplication/clarity).
- [ ] No scope creep into new features.
