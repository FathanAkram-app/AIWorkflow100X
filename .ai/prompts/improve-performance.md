# Prompt: Improve Performance

```
Follow .ai/CLAUDE.md, then run .ai/workflows/performance.md as agents/performance.

Symptom: <slow endpoint / high memory / cost>
Measurable target: <e.g. p95 < 200ms, -30% memory>

Establish a baseline, PROFILE to find the real bottleneck (no guessing), then
reduce work (algorithm/query/cache/batch) before micro-tuning. Apply one change at
a time and re-measure. Keep correctness and tests intact. Report before/after
numbers and trade-offs.
```
