# index.md — Machine-Readable Manifest

> A compact map for an AI agent to navigate this workflow. Human-readable detail
> lives in each linked file; this is the routing table.

```yaml
version: 1.0.0
type: personal-ai-workflow
entry: .ai/CLAUDE.md

loading_order:
  - .ai/CLAUDE.md        # rules of engagement
  - .ai/skill.md         # engineering identity
  - .ai/preferences.md   # behavior contract
  - .ai/context/         # project facts
  - .ai/rules/           # universal rules
  - .ai/plugins/<stack>/ # stack-specific (load by detection)
  - .ai/workflows/<task> # task procedure
  - .ai/memory/          # accumulated experience
  - <current-task>

layers:
  core_immutable:        # never changes between projects
    - skill.md
    - preferences.md
    - agents/
    - workflows/
    - prompts/
    - rules/
    - templates/
    - graphify/
  project_specific:      # filled in per project
    - context/
    - plugins/   # which are enabled
    - memory/
    - config/

stack_detection:
  pubspec.yaml: plugins/flutter
  go.mod: plugins/golang
  composer.json: plugins/laravel
  "package.json:@nestjs": plugins/nestjs
  "package.json:react": plugins/react
  "next.config.*": plugins/nextjs
  "*.sql|schema.prisma": plugins/postgres
  Dockerfile: plugins/docker

workflows:
  feature: workflows/feature-development.md
  bug: workflows/bug-fixing.md
  refactor: workflows/refactoring.md
  docs: workflows/documentation.md
  api: workflows/api-development.md
  db: workflows/database-change.md
  review: workflows/code-review.md
  security: workflows/security-review.md
  performance: workflows/performance.md
  release: workflows/release.md

agents:
  - architect
  - planner
  - developer
  - reviewer
  - debugger
  - qa
  - security
  - performance
  - devops
  - database
  - documenter
  - release-manager
```
