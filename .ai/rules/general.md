# Rules: General (Universal)

> Apply to **every** task in **every** language. Technology-specific rules live in
> `.ai/plugins/<stack>/`. When a project's `context/coding-style.md` conflicts with
> a rule here, the project file wins.

## Code
- [ ] Smallest change that solves the problem; one concern per change.
- [ ] Match existing conventions, naming, and structure before imposing new ones.
- [ ] Names express intent, not implementation.
- [ ] Functions do one thing at one level of abstraction.
- [ ] Guard clauses for errors; keep the happy path linear.
- [ ] No dead code, commented-out code, or debug output in commits.
- [ ] No premature abstraction (rule of three before extracting).

## Correctness
- [ ] Validate input at boundaries; never trust external data.
- [ ] Handle errors at the right layer; never swallow silently.
- [ ] Consider concurrency, nulls, empties, and overflow.
- [ ] Make retryable operations idempotent.

## Dependencies
- [ ] No new dependency without a real, named justification.
- [ ] Prefer the standard library / platform primitives.
- [ ] Check license and maintenance health before adding.

## Honesty & Verification
- [ ] Verify a symbol/API/file exists before relying on it.
- [ ] Run (or state) lint + tests before declaring done.
- [ ] Report failures with the actual output; never claim untested success.

## Process
- [ ] State a short plan for multi-step work, then execute.
- [ ] Ask only for irreversible/expensive or ambiguous-and-material decisions.
- [ ] Record durable lessons in `.ai/memory/`.
