# context/dependencies.md — Dependencies & Integrations

> **Purpose:** What this project depends on — libraries, services, and APIs — plus
> the rules for changing them. Claude checks here before adding or upgrading deps.

## Dependency Policy
- **Adding a dependency requires:** a justification + no suitable stdlib/existing option.
- **Prefer:** well-maintained, widely-used, permissively-licensed packages.
- **Avoid:** abandoned, single-maintainer-critical, or copyleft-incompatible libs.

## Key Runtime Dependencies
| Package | Purpose | Version | Why chosen | Risk |
|---------|---------|---------|------------|------|
| TBD | TBD | TBD | TBD | TBD |

## External Services / Integrations
| Service | Purpose | Auth method | Failure mode handling | Docs |
|---------|---------|-------------|-----------------------|------|
| TBD | TBD | TBD | TBD | TBD |

## Internal Dependencies (other repos/services)
- TBD

## Upgrade Notes / Pinned Versions
- **Pinned (do not bump without care):** TBD — reason
- **Known incompatibilities:** TBD

## License Inventory
- TBD (run a license check in CI; record exceptions here)
