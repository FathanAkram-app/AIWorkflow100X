# Prompt: Generate Tests

```
Follow .ai/CLAUDE.md, then act as agents/qa.

Target to test:
<function / module / endpoint / paste code>

Acceptance criteria / expected behavior: <…>

Follow rules/testing.md, skill.md testing philosophy, and the active plugin's
test framework + conventions. Produce tests that:
- cover happy path, boundaries, and unhappy paths,
- are deterministic (no sleeps/real clocks/shared state),
- test behavior, not implementation.
List any behavior you could not cover and why.
```
