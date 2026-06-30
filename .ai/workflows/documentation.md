# Workflow: Documentation

## Purpose
Create or update documentation that is accurate, durable, and actionable.

## Inputs
- The subject (feature, module, API, decision, onboarding)
- Target audience (user / contributor / operator / future me)

## Required Context
- The code/feature, `templates/` (readme, adr, api, architecture), `context/`

## Steps
1. **Identify audience & purpose.** Pick the matching template. → `agents/documenter`
2. **Gather truth from the code**, not assumptions. Verify commands/examples run.
3. **Draft** with: what, why, how to run, how to extend.
4. **Add diagrams** (Mermaid) where there are >3 moving parts. → `.ai/graphify/`
5. **Place docs next to the code** and link from the README index.
6. **Review for accuracy** and skimmability. → `agents/reviewer`

## Expected Deliverables
- The doc artifact from a template.
- Working examples/commands (verified).
- Diagrams where useful.
- A `decision-log.md` row if a decision was documented.

## Completion Checklist
- [ ] Audience and purpose are clear.
- [ ] Every command/example was verified to work.
- [ ] Explains *why*, not just *what*.
- [ ] Diagrams added where structure is non-obvious.
- [ ] Linked from the relevant index/README.
- [ ] Updated in the same change as the code it describes.
