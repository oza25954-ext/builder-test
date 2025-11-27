# Pegasus Web Next - AI Assistant Context

This document provides AI assistants with essential context about the project structure, conventions, and best practices.

## Project Overview

**Pegasus Web Next** is a Next.js web application for Pegasus Airlines, built as a monorepo using Turborepo.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **UI Library**: Material UI v7
- **Build Tool**: Turborepo
- **Package Manager**: pnpm 10.23.0
- **Language**: TypeScript
- **Styling**: Material UI + Emotion (via MUI)

## Project Structure

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Main Next.js application
│   │   ├── app/                # Next.js App Router pages
│   │   └── public/             # Static assets
│   └── storybook/              # Storybook component showcase
│       ├── src/
│       │   └── stories/        # Story files
│       └── .storybook/         # Storybook configuration
├── packages/
│   ├── shared/
│   │   └── ui/                 # Shared UI component library
│   │       ├── src/
│   │       │   ├── components/ # React components
│   │       │   ├── theme/      # MUI theme configuration
│   │       │   └── providers/  # React context providers
│   │       └── dist/           # Built output
│   ├── domains/
│   │   ├── booking/            # Booking domain package
│   │   │   └── src/
│   │   │       ├── components/
│   │   │       ├── hooks/
│   │   │       ├── services/
│   │   │       └── types/
│   │   └── profile/            # Profile domain package
│   │       └── src/
│   │           ├── components/
│   │           ├── hooks/
│   │           ├── services/
│   │           └── types/
│   └── config/
│       ├── eslint/             # ESLint configuration
│       └── typescript/         # TypeScript configuration
└── .github/                     # GitHub workflows and templates
```

## Key Directories

### `apps/web/`

- Main Next.js application
- App Router structure (`app/` directory)
- Entry point: `app/layout.tsx`
- Uses `PegasusThemeProvider` from `@pegasus/ui`

### `packages/shared/ui/`

- Shared UI component library
- All reusable components
- Theme configuration
- Exported via `packages/shared/ui/src/index.ts`
- Import pattern: `import { Component } from "@pegasus/ui"`

### `packages/domains/`

- Domain-specific packages
- Each domain (booking, profile, etc.) has its own package
- Contains components, hooks, services, and types
- Import pattern: `import { Component } from "@pegasus/booking"`

### `packages/config/`

- Shared configuration packages
- `eslint/` - ESLint configurations
- `typescript/` - TypeScript configurations

### `packages/ui/src/theme/`

- MUI theme customization
- Palette: Brand colors (Pegasus Airlines)
- Typography: Font configurations
- Components: Default props for MUI components

### `apps/storybook/`

- Storybook component showcase
- Story files: `src/stories/*.stories.ts`
- Configuration: `.storybook/`
- Uses `PegasusThemeProvider` for theming
- Accessible at http://localhost:6006

## Development Guidelines

### Component Development

1. **Location**:
   - Shared UI components: `packages/shared/ui/src/components/`
   - Domain components: `packages/domains/{domain}/src/components/`
2. **Pattern**: Extend MUI components, don't create from scratch
3. **Export**:
   - Shared UI: Add to `packages/shared/ui/src/index.ts`
   - Domain packages: Add to `packages/domains/{domain}/src/index.ts`
4. **Types**: Use TypeScript, export types with components

### Styling

- Use Material UI theme system
- Customize via `packages/shared/ui/src/theme/`
- Don't use inline styles or CSS modules
- Use theme spacing, colors, typography

### Import Patterns

```typescript
// ✅ Correct - Import from package
import { Button, TextField } from "@pegasus/ui";

// ❌ Wrong - Direct MUI import (unless necessary)
import { Button } from "@mui/material";
```

### File Naming

- Components: PascalCase (`Button.tsx`, `PageContainer.tsx`)
- Utilities: camelCase (`utils.ts`, `helpers.ts`)
- Types: PascalCase with `.types.ts` suffix (optional)

## Build System

- **Turborepo**: Monorepo build orchestration
- **pnpm**: Package manager with workspace support
- **TypeScript**: Type checking
- **ESLint**: Code linting

## CI/CD

- **CI**: GitHub Actions (`.github/workflows/ci.yml`)
- **Runner**: Self-hosted runner (Linux, X64)
- **Checks**: Lint, type-check, build
- **No deployment**: Currently only CI checks

## Common Commands

```bash
pnpm dev              # Start development server
pnpm build            # Build all packages
pnpm lint             # Run ESLint
pnpm check-types      # TypeScript type checking
pnpm storybook        # Start Storybook dev server
pnpm build-storybook  # Build Storybook for production
```

## AI Assistant Guidelines

When helping with this project:

1. **Check existing patterns** before suggesting new approaches
2. **Use MUI components** as base, extend with custom props
3. **Follow monorepo structure**:
   - Shared UI components: `packages/shared/ui/`
   - Domain packages: `packages/domains/{domain}/`
   - Config packages: `packages/config/`
4. **Respect TypeScript** - provide proper types
5. **Use theme system** - don't hardcode colors/spacing
6. **Check MUI docs** - reference `.ai/mui-reference.md`
7. **Create Storybook stories** - when adding new components, create stories in `apps/storybook/src/stories/`
8. **Use PegasusThemeProvider** - all Storybook stories are wrapped with the theme provider

## Brand Guidelines

- **Primary Color**: Yellow/Gold (#fdb813) - Pegasus brand
- **Secondary Color**: Orange (#fa660b) - Accent color
- **Typography**: System fonts (Geist fonts available)
- **Style**: Modern, clean, airline-focused
