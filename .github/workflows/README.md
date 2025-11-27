# GitHub Actions Workflows

## Workflows

- **CI** (`ci.yml`) - Lint, type-check ve build
- **Deploy** (`deploy.yml`) - Production deployment
- **Preview** (`preview.yml`) - PR preview deployments

## Setup

GitHub repository Settings → Secrets and variables → Actions

Gerekli secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
