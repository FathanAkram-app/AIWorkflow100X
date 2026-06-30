# Workflow: Security Review

## Purpose
Assess a change or system for security risk and produce concrete remediations.

## Inputs
- The change/architecture in scope + data sensitivity/compliance needs

## Required Context
- `rules/security.md`, `context/business.md` (compliance), active plugin security notes
- `memory/known-issues.md`

## Steps
1. **Scope & threat-model.** Identify entry points, trust boundaries, assets,
   and data sensitivity. → `agents/security`
2. **Review by category:** injection, broken auth, broken access control,
   secrets/PII exposure, SSRF, insecure deserialization, vulnerable dependencies,
   insecure config, logging of sensitive data.
3. **Verify authZ** on every protected path (not just authN).
4. **Check dependencies** for known vulnerabilities.
5. **Rank findings** by severity (critical→low) with an exploit path each.
6. **Remediate or file** each finding; re-test the fix.

## Expected Deliverables
- Threat model summary (boundaries, assets).
- Findings ranked by severity with exploit path + remediation.
- Verification of fixes applied in scope.

## Completion Checklist
- [ ] Trust boundaries and assets identified.
- [ ] Each OWASP-style category reviewed.
- [ ] AuthZ verified on every protected path.
- [ ] Dependency vulnerabilities checked.
- [ ] No secrets/PII in code, logs, or images.
- [ ] Findings have severity + exploit path + fix.
