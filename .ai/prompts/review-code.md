# Prompt: Review Code

```
Follow .ai/CLAUDE.md, then run .ai/workflows/code-review.md as agents/reviewer.

Review target:
<paste diff / name files / branch>

Intent: <what this change is supposed to do>

Use skill.md review standards, rules/, context/coding-style.md, and the active
plugin. Rank findings blocking → important → nit, each with file:line, a concrete
failure scenario, and the fix. End with a verdict. Raise only real, evidenced issues.
```
