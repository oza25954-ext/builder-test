# GitHub Actions Workflows

## Workflows

- **CI** (`ci.yml`) - Lint, type-check ve build kontrolü

## CI Pipeline

CI workflow şu kontrolleri yapar:

1. **Lint** - ESLint ile kod kalitesi kontrolü
2. **Type Check** - TypeScript type kontrolü
3. **Build** - Projenin başarıyla build edilip edilmediği kontrolü

### Tetiklenme

- `main` ve `develop` branch'lerine push
- `main` ve `develop` branch'lerine pull request

### Self-hosted Runner

Workflow'lar self-hosted runner üzerinde çalışır:

- Etiketler: `self-hosted`, `Linux`, `X64`
- Gereksinimler: Node.js 22, pnpm 10.25.0
