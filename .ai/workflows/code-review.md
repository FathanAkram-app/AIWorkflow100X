# Workflow: Code Review

## Purpose
Evaluate a change for correctness, security, clarity, and convention fit.

## Inputs
- The diff/PR and its stated intent + acceptance criteria

## Required Context
- `skill.md` review standards, `rules/`, `context/coding-style.md`, active plugin
- `memory/mistakes.md` (recurring issues to watch)

## Steps
1. **Understand intent.** What should this change do? Does the diff match? → `agents/reviewer`
2. **Correctness pass.** Logic, edge cases, error handling, concurrency.
3. **Security pass.** Input validation, authz, secrets, injection. → `agents/security`
4. **Design/clarity pass.** Naming, structure, duplication, convention fit.
   - **If the diff touches UI:** run the `ui-ux-pro-max` skill's guideline check
     (accessibility, touch, states, tokens, motion). → `agents/designer`
5. **Test pass.** Are behaviors (incl. unhappy paths) actually tested? → `agents/qa`
6. **Rank findings** blocking → important → nit; give file:line + concrete fix.
7. **Verdict:** approve / approve-with-nits / request-changes.

## Expected Deliverables
- Ranked findings with locations and fixes.
- An explicit verdict.
- Optional: notes for `memory/mistakes.md` if a pattern recurs.

## Completion Checklist
- [ ] Diff verified against stated intent.
- [ ] Correctness, security, clarity, and tests each assessed.
- [ ] Findings cite file:line with a concrete failure scenario + fix.
- [ ] Blocking issues separated from nits.
- [ ] Verdict given.
- [ ] Only real, evidenced issues raised (no speculation theater).
