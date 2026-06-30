# Workflow: Release

## Purpose
Ship a version of the software safely, with notes, versioning, and a rollback plan.

## Inputs
- The change set since the last release
- Target environment(s)

## Required Context
- `context/stack.md`, `templates/release-notes.md`, `plugins/docker` (if used)
- `workflows/code-review.md`, `workflows/security-review.md` outcomes

## Steps
1. **Freeze & verify.** All targeted changes merged; CI green. → `agents/release-manager`
2. **Determine version.** Semver from the change set (breaking/feature/fix).
3. **Pre-flight checklist:** tests green, migrations ready+reversible, docs updated,
   security review clean, config/secrets in place.
4. **Assemble changelog** (developers) + **release notes** (users).
5. **Define rollback.** The exact trigger and steps to revert (incl. migrations).
6. **Deploy** via the pipeline; run health checks. → `agents/devops`
7. **Verify in production** (smoke tests, key metrics).
8. **Tag** the release and record in `decision-log.md` if notable.

## Expected Deliverables
- Versioned, tagged release.
- Changelog + user-facing release notes.
- Executed deploy with health verification.
- Documented, tested rollback path.

## Completion Checklist
- [ ] CI green; no skipped gates.
- [ ] Semver bump correct.
- [ ] Migrations ready and reversible.
- [ ] Changelog + release notes written.
- [ ] Rollback trigger + steps defined and tested.
- [ ] Health checks pass post-deploy.
- [ ] Release tagged.
