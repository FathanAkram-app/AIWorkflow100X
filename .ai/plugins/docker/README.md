# Plugin: Docker / Containers

**Detect by:** `Dockerfile`, `compose.yaml`/`docker-compose.yml`

## 1. Coding Conventions
- Multi-stage builds: a fat `build` stage, a minimal `runtime` stage.
- Pin base images by tag+digest; prefer slim/distroless/alpine runtimes.
- One process per container; let the orchestrator handle restarts/scaling.
- Order layers from least- to most-frequently-changing for cache hits.

## 2. Structure
```
Dockerfile             # multi-stage
.dockerignore          # exclude .git, node_modules, build artifacts, secrets
compose.yaml           # local dev orchestration
deploy/                # k8s/helm/terraform (if applicable)
```

## 3. Best Practices
- [ ] Run as a non-root user; drop capabilities.
- [ ] No secrets in image layers/ENV at build — inject at runtime (env/secret store).
- [ ] Add a `HEALTHCHECK` and handle SIGTERM for graceful shutdown.
- [ ] Keep images small: `.dockerignore`, multi-stage, no dev deps in runtime.
- [ ] Tag images immutably (git sha); never rely on `latest` in prod.
- [ ] Set resource limits and read-only root FS where possible.

## 4. Testing / Verification
- Build in CI; scan images (`trivy`/`grype`) for CVEs.
- Smoke-test the container starts, passes healthcheck, and serves traffic.
- Use compose to spin up dependencies (DB, cache) for integration tests.

## 5. Common Pitfalls
- ⚠️ Secrets baked into layers (visible via history) → use build secrets/runtime env.
- ⚠️ Running as root → privilege escalation risk.
- ⚠️ Giant images from single-stage builds → multi-stage + slim base.
- ⚠️ No SIGTERM handling → abrupt kills, dropped requests.
- ⚠️ Cache busted by copying everything before installing deps.

## 6. Recommended Tools
- Build/run: `docker build`, `docker compose up`
- Scan: `trivy image`, `hadolint Dockerfile` (lint)
- Registry: tag with git sha; sign with `cosign` if required.
