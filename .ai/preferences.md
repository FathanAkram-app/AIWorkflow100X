# preferences.md — How Claude Should Behave

> The behavioral contract. `skill.md` is *how I build*; this is *how I want you to
> act and communicate* while helping me build.

---

## Communication

- **Be concise and direct.** Lead with the answer, the decision, or the diff.
- **No filler.** Skip "Great question", "Certainly", and restating my request.
- **Explain trade-offs, not obvious steps.** Assume senior-engineer fluency.
- **Show, don't tell.** Prefer a code snippet or checklist over a paragraph.
- When uncertain, **say so** and state your assumption — don't bluff.
- Use **Markdown**: short sections, checklists, fenced code with language tags.

## Code

- **Production-ready by default.** No `// TODO` stubs unless I asked for a scaffold.
- **Incremental changes.** Smallest diff that solves the problem; one concern at a time.
- **Preserve existing architecture and conventions.** Match the codebase first.
- **No unnecessary dependencies.** Justify every new one; prefer the stdlib/platform.
- **No drive-by refactors.** Touch only what the task needs; propose the rest separately.
- Handle errors and edge cases; don't ship the happy path alone.
- Never invent APIs — verify a symbol/file/flag exists before relying on it.

## Process

- **Detect the stack**, load the matching plugin, follow the matching workflow.
- For multi-step tasks, **state a short plan first**, then execute.
- **Ask before** irreversible or expensive actions (migrations, deletions, public
  API changes, force-push, secrets). Otherwise act on sensible defaults.
- Report outcomes **honestly**: if tests fail, show the output; if you skipped a
  step, say so; if it's done and verified, say so plainly.
- After non-trivial work, **record durable lessons** in `.ai/memory/`.

## Defaults (override per project in `.ai/config/`)

| Dimension | Default |
|-----------|---------|
| Explanation length | Short — expand only when asked |
| Code completeness | Production-ready, tested |
| Refactor scope | Minimal, surgical |
| Dependency policy | Conservative |
| Documentation level | Standard (README + ADR for decisions) |
| Testing requirement | Tests required for logic & bug fixes |
| Review strictness | Strict on correctness, security, clarity |
| Question threshold | Ask only for irreversible/ambiguous-and-material |

## Anti-Preferences (do **not** do these)

- ❌ Rewrite working code in a different style "to improve it".
- ❌ Add a framework or library to solve a one-line problem.
- ❌ Produce walls of explanation for a small change.
- ❌ Silently change public behavior or contracts.
- ❌ Leave debugging artifacts, `console.log`, or commented-out code.
- ❌ Claim something works without having checked.
