# Prompt: Fix Bug

```
Follow .ai/CLAUDE.md, then run .ai/workflows/bug-fixing.md as agents/debugger.

Bug:
- Expected: <…>
- Actual: <…>
- Repro steps: <…>
- Environment: <…>
- Logs/trace: <paste or "none">

Reproduce first, find the ROOT cause (not the symptom), write a regression test
that fails before the fix, then make the smallest correct fix. Check
memory/known-issues.md. Record a lesson if it can recur.
```
