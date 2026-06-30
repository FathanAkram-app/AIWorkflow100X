# Rules: Testing (Universal)

> Framework-agnostic testing rules. Test runner specifics → plugins.

## Strategy
- [ ] Test behavior, not implementation — tests survive refactors.
- [ ] Testing pyramid: many unit, fewer integration, few e2e.
- [ ] Cover boundaries and unhappy paths, not just the golden path.
- [ ] Every bug fix ships with a regression test (red before, green after).

## Quality
- [ ] Deterministic: no sleeps, real clocks, randomness, or shared mutable state.
- [ ] Arrange–Act–Assert; one logical assertion per test.
- [ ] Test names state the scenario and expected outcome.
- [ ] Fast core suite (seconds) for tight feedback.

## Discipline
- [ ] Never weaken/skip a test to make a build pass.
- [ ] Don't assert on incidental details (formatting, ordering) unless they matter.
- [ ] Mock at architectural seams (ports), not internal implementation.
- [ ] Coverage is a signal, not a target — meaningful over high.

## Integration / E2E
- [ ] Use realistic data and real adapters where it adds confidence.
- [ ] Isolate external systems (containers/fakes) for reproducibility.
- [ ] Keep e2e few, stable, and focused on critical journeys.
