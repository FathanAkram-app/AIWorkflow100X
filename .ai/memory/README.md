# memory/ — Accumulated Project Experience

> **Purpose:** The project's long-term memory. Claude reads it before work to avoid
> repeating mistakes and to reuse proven patterns, and appends to it after
> non-trivial work. Keep entries **short, dated, generalizable, and actionable** —
> not a chat log.

## Files
| File | Holds |
|------|-------|
| [lessons.md](./lessons.md) | What worked; reusable insights |
| [mistakes.md](./mistakes.md) | What went wrong + how to avoid it |
| [patterns.md](./patterns.md) | Reusable solutions adopted in this project |
| [known-issues.md](./known-issues.md) | Open problems, gotchas, workarounds |
| [decisions.md](./decisions.md) | Decisions made during implementation sessions |

## Entry format (all files)
```
### YYYY-MM-DD — <short title>
- Context: <where/when this applies>
- Insight/Issue: <the durable point>
- Action: <what to do next time>
```

## When to write
- After fixing a non-obvious bug → `mistakes.md` / `known-issues.md`.
- After discovering a clean approach → `patterns.md` / `lessons.md`.
- After making an implementation-time choice → `decisions.md` (+ `context/decision-log.md`).
Skip what the code or git history already records.
