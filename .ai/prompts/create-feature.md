# Prompt: Create Feature

```
Follow the AI loading order in .ai/CLAUDE.md, then run
.ai/workflows/feature-development.md.

Feature:
<one-line description>

Acceptance criteria:
- <criterion 1>
- <criterion 2>

Constraints: <deadline / platform / compliance, or "none">

Load: context/{project,architecture,coding-style}.md and the plugin matching the
detected stack. Start by clarifying assumptions and running the graphify design
step before writing code. Keep changes incremental and tested.
```
