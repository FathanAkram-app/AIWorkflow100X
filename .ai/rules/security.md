# Rules: Security (Universal)

> Baseline security rules for every project. Plugin notes add stack specifics.

## Input & Output
- [ ] Treat all external input as hostile; validate + sanitize at the boundary.
- [ ] Parameterized queries / safe templating — never concatenate untrusted input.
- [ ] Encode output for its context (HTML/JS/SQL/shell) to prevent injection.

## AuthN / AuthZ
- [ ] Authenticate at the edge; authorize on **every** protected resource.
- [ ] Enforce least privilege; deny by default.
- [ ] Check object-level ownership (no IDOR) on every access.

## Secrets & Data
- [ ] No secrets in code, configs, logs, or images — use a secret manager/env.
- [ ] Never log secrets, tokens, or PII.
- [ ] Encrypt sensitive data in transit (TLS) and at rest where required.
- [ ] Minimize data collection/retention to what's needed.

## Dependencies & Config
- [ ] Scan dependencies for known vulnerabilities; patch promptly.
- [ ] Secure defaults: disable debug, lock down CORS, set security headers.
- [ ] Use established, vetted crypto libraries — never roll your own.

## Practices
- [ ] Rate-limit and throttle public/auth endpoints.
- [ ] Fail securely (no sensitive detail in error messages to clients).
- [ ] Tie every finding to a realistic exploit path before acting.
