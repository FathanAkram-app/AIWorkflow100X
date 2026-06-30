# Rules: Git & Version Control (Universal)

## Commits
- [ ] One logical change per commit; keep them atomic and reviewable.
- [ ] Conventional Commits: `type(scope): summary` in imperative mood (≤72 chars).
- [ ] Body explains **why**, notes trade-offs; footer for `BREAKING CHANGE` / issue refs.
- [ ] types: feat, fix, refactor, perf, docs, test, build, ci, chore, revert.
- [ ] Never commit secrets, large binaries, or generated artifacts.

## Branches
- [ ] Short-lived feature branches off the default branch.
- [ ] Branch naming: `type/short-description` (e.g. `feat/user-export`).
- [ ] Rebase/squash to keep history clean; avoid noisy merge commits where policy says so.

## Pull Requests
- [ ] PR describes intent, approach, and how it was tested.
- [ ] CI green (lint + tests) before requesting review.
- [ ] Small, focused PRs over giant ones.
- [ ] Link the issue/ticket; note any migration or rollout step.

## Safety
- [ ] Never force-push shared branches without explicit agreement.
- [ ] Don't bypass hooks or signing (`--no-verify`, `--no-gpg-sign`) unless asked.
- [ ] Commit/push only when the user asks; branch first if on the default branch.
- [ ] End AI-authored commit messages with the configured Co-Authored-By trailer.
