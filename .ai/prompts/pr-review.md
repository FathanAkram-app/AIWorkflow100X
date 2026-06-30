# Prompt: PR Review

```
Follow .ai/CLAUDE.md, then run .ai/workflows/code-review.md (PR scope).

PR: <link / branch / paste description>
Stated intent & acceptance criteria: <…>

Review the full PR: correctness, security (agents/security), clarity/conventions,
and test adequacy (agents/qa). Confirm the diff matches the description and scope
isn't creeping. Output:
1. Summary of what the PR does (your understanding).
2. Findings ranked blocking → important → nit (file:line + fix).
3. Verdict: approve / approve-with-nits / request-changes.
```
