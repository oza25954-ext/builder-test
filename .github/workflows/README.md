# GitHub Actions Workflows

This directory contains GitHub Actions workflows for CI/CD.

## Workflows

### CI (`ci.yml`)
Runs on every push and pull request to `main` and `develop` branches:
- **Lint**: Runs ESLint across all packages
- **Type Check**: Validates TypeScript types
- **Build**: Builds all packages and apps

### Deploy (`deploy.yml`)
Runs on pushes to `main` branch:
- Builds the project
- Deploys to production (Vercel by default)

### Preview Deploy (`preview.yml`)
Runs on pull requests:
- Builds the project
- Creates a preview deployment

### Dependabot Auto-merge (`dependabot.yml`)
Automatically merges Dependabot PRs after CI passes.

## Required Secrets

### For Vercel Deployment
Add these secrets in GitHub repository settings:

- `VERCEL_TOKEN`: Your Vercel API token
- `VERCEL_ORG_ID`: Your Vercel organization ID
- `VERCEL_PROJECT_ID`: Your Vercel project ID

### For Custom Server Deployment
- `DEPLOY_SSH_HOST`: SSH hostname
- `DEPLOY_SSH_USER`: SSH username
- `DEPLOY_SSH_KEY`: SSH private key

## Setup Instructions

1. Go to your GitHub repository
2. Navigate to Settings → Secrets and variables → Actions
3. Add the required secrets listed above
4. Push to `main` branch to trigger deployment

## Environment Variables

If you need environment variables for your builds, add them in:
- GitHub repository settings → Secrets and variables → Actions → Variables
- Or in your deployment platform (Vercel, etc.)

