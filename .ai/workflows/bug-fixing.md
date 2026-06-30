# Workflow: Bug Fixing

## Purpose
Diagnose and fix a defect at its root cause, with a regression test guarding it.

## Inputs
- Bug report: expected vs. actual, steps to reproduce, environment
- Logs / stack traces / failing test if available

## Required Context
- `context/architecture.md`, relevant code, `memory/known-issues.md`, `mistakes.md`
- Active `plugins/<stack>/`

## Steps
1. **Reproduce.** Establish a reliable repro; capture the exact failure. → `agents/debugger`
2. **Localize.** Narrow to the minimal failing case; read surrounding code.
3. **Root-cause.** Form hypotheses, test one at a time, identify the true cause.
   → `agents/debugger`
4. **Write a failing regression test** that captures the bug. (Red.)
5. **Fix at the source** with the smallest correct change. (Green.)
6. **Verify** no regressions: run the focused test + the suite.
7. **Review.** Confirm the fix addresses cause, not symptom. → `agents/reviewer`
8. **Record.** Add to `memory/mistakes.md` / `known-issues.md` if generalizable.

## Expected Deliverables
- A failing-then-passing regression test.
- A minimal root-cause fix.
- A short root-cause writeup (mechanism, not "works now").
- Memory entry if the class of bug can recur.

## Completion Checklist
- [ ] Bug reproduced before the fix.
- [ ] Regression test fails without the fix, passes with it.
- [ ] Fix is at the root cause, minimal in scope.
- [ ] Full suite green; no new failures.
- [ ] No test was weakened to pass.
- [ ] Lesson recorded if relevant.
