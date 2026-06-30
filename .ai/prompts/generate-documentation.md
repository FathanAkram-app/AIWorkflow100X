# Prompt: Generate Documentation

```
Follow .ai/CLAUDE.md, then run .ai/workflows/documentation.md as agents/documenter.

Subject: <feature / module / API / decision / onboarding>
Audience: <user / contributor / operator / future me>

Pick the matching template in .ai/templates/. Gather truth from the code, verify
every command/example actually runs, explain WHY (not just what), and add a
Mermaid diagram if there are >3 moving parts. Place the doc next to the code and
link it from the README index.
```
