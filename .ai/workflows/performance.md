# Workflow: Performance Optimization

## Purpose
Make the system measurably faster/cheaper by fixing the real bottleneck.

## Inputs
- The symptom (slow endpoint, high memory/cost) + a measurable target

## Required Context
- `context/architecture.md` (NFRs), active plugin, profiling tools

## Steps
1. **Set baseline + target.** Measure current p50/p95/throughput/memory/cost.
   → `agents/performance`
2. **Profile.** Find the actual hotspot with data — do not guess.
3. **Reduce work first.** Better algorithm, fewer queries (N+1), caching, batching,
   pagination — before micro-optimizations.
4. **Apply one change at a time** and re-measure.
5. **Guard correctness.** Keep/extend tests around optimized paths. → `agents/qa`
6. **Document** the before/after + trade-offs introduced.

## Expected Deliverables
- Baseline and post-change measurements (same method).
- The optimization, isolated and explained.
- Trade-offs noted (complexity, memory, readability).

## Completion Checklist
- [ ] Target was measurable and stated up front.
- [ ] Bottleneck identified with profiling evidence.
- [ ] Change reduces real work, not just micro-tuned.
- [ ] Before/after numbers prove the gain.
- [ ] Correctness preserved; tests intact.
- [ ] Trade-offs documented.
