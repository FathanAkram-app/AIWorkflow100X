# Prompt: Security Audit

```
Follow .ai/CLAUDE.md, then run .ai/workflows/security-review.md as agents/security.

Scope: <change / module / whole service>
Data sensitivity & compliance: <PII? GDPR/HIPAA/PCI? or "none">

Threat-model the scope (entry points, trust boundaries, assets). Review for
injection, broken auth, broken access control, secrets/PII exposure, SSRF,
insecure deserialization, vulnerable dependencies, and insecure config. Verify
authZ on every protected path. Report findings ranked by severity with an exploit
path and a concrete fix.
```
