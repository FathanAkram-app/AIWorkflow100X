# Prompt: Commit Message

```
Follow .ai/CLAUDE.md and rules/git.md.

Generate a Conventional Commit message for this change:
<paste diff / describe change>

Format:
  type(scope): summary in imperative mood, <=72 chars
  <blank line>
  - why the change was needed (not just what)
  - notable trade-offs / follow-ups
  <footer: BREAKING CHANGE / refs #issue if applicable>

types: feat, fix, refactor, perf, docs, test, build, ci, chore, revert.
One logical change per commit. No noise.
```
