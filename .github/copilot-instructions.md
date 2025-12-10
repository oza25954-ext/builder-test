# GitHub Copilot Instructions

**Pegasus Web Next** - Next.js 16 monorepo with Turborepo, pnpm, MUI v7.

## Structure

- `apps/web/` - Main Next.js app (App Router)
- `packages/design-system/` - MUI v7 components
- `packages/state/` - Redux Toolkit
- `packages/data-access/` - RTK Query
- `packages/domains/` - Feature modules (booking, profile)

## Commands

```bash
pnpm dev              # Start dev server
pnpm build            # Build
pnpm lint             # ESLint
pnpm check-types      # TypeScript
pnpm test             # Run tests
```

## AI & Copilot Usage

- Read the `.ai/llms/` references before generating code; prefer existing components and patterns.
- Use pnpm only; add deps from the root with explicit `--filter` when package-specific; avoid new deps without approval.
- Keep suggestions concise with file paths and types; avoid inline styles and direct `@mui/material` imports.
- Validate assumptions: ask for target page/route, API slice, state slice, and design intent before scaffolding.
- Tests: default to Vitest + React Testing Library (`.ai/llms/vitest.txt`, `.ai/llms/react-testing-library.txt`); use jsdom for DOM work.

### Prompting Checklist

- Identify app/package scope and key files to read.
- Confirm data source (RTK Query) and required cache tags/invalidations.
- Specify required states (loading/error/empty) and accessibility expectations.
- Note design system pieces to reuse (component names, theme tokens).

## Core Guidelines

### MUI & Design System

**✅ DO:**

- Import from `@pegasus/design-system`
- Use theme tokens: `theme.palette.primary.main`
- Use sx prop for styling

**❌ DON'T:**

- Import from `@mui/material` (except types)
- Hardcode colors: `#fdb813`
- Use inline styles

**Colors:**

- Primary: `theme.palette.primary.main` (#fdb813)
- Secondary: `theme.palette.secondary.main` (#fa660b)

### File Naming

- Components: `PascalCase.tsx`
- Hooks: `camelCase` with `use` prefix
- Types: `ComponentName.types.ts`
- Utils: `camelCase.ts`

### TypeScript

- Strict typing enabled
- Max 2 levels relative imports
- Use `interface` for objects, `type` for unions
- Import types: `import type { ... }`

### API Integration

- Use RTK Query from `@pegasus/data-access`
- API routes: `apps/web/app/api/`
- State: `@pegasus/state`
- Proper cache tags and error handling

### Dependencies

- Use pnpm only
- Install from root: `pnpm install`
- Shared deps → root `package.json`
- Package deps → specific `package.json`

### Git Workflow

- Branch: `feature/`, `fix/`, `chore/`
- Commits: Conventional format (`feat:`, `fix:`, `docs:`)
- CI: All checks must pass

### File Naming Conventions

- **Components**: PascalCase (`Button.tsx`, `Header.tsx`)
- **Utilities**: camelCase (`formatDate.ts`, `validators.ts`)
- **Types**: PascalCase (`ButtonProps`, `UserData`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`, `useBooking.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)

### API Integration

- Use RTK Query from `@pegasus/data-access`
- API endpoints: `apps/web/app/api/` (Next.js API routes)
- Define API slices in `packages/data-access/src/api/`
- State management in `@pegasus/state`
- Use proper cache tags for invalidation
- Handle loading/error states consistently
- Use TypeScript for API responses and request payloads

**API Patterns:**

```typescript
// ✅ Correct: RTK Query with proper typing
export const bookingApi = createApi({
  reducerPath: "bookingApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/bookings",
  }),
  tagTypes: ["Booking", "User"],
  endpoints: (builder) => ({
    getBookings: builder.query<Booking[], void>({
      query: () => "",
      providesTags: ["Booking"],
    }),
    createBooking: builder.mutation<Booking, Partial<Booking>>({
      query: (booking) => ({
        url: "",
        method: "POST",
        body: booking,
      }),
      invalidatesTags: ["Booking"],
    }),
  }),
});
```

### Dependency Management

- **Use pnpm only** (not npm or yarn)
- **Install from root**: Always run `pnpm install` from workspace root
- **Shared deps**: Add to root `package.json`
- **Package-specific deps**: Add to specific package's `package.json`
- **Version consistency**: Use exact versions in workspace (`^1.0.0` → `1.0.0`)
- **Peer dependencies**: Ensure proper peer dependency configuration
- **Dev dependencies**: Separate dev and production dependencies properly

**Adding Dependencies:**

```bash
# Shared dependency (used by multiple packages)
pnpm add react-hook-form -w

# Package-specific dependency
pnpm add @hookform/resolvers --filter @pegasus/design-system

# Development dependency
pnpm add -D @types/node --filter @pegasus/web
```

### Git Workflow

- **Branch naming**: `feature/feature-name`, `fix/bug-description`, `chore/task-name`, `docs/update`
- **Commit format**: Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`)
- **PR requirements**: All CI checks must pass (lint, type-check, build, audit)
- **PR template**: Use provided template in `.github/PULL_REQUEST_TEMPLATE.md`
- **Pre-commit hooks**: Husky configured for linting and formatting

**Commit Examples:**

```bash
feat(booking): add cancellation functionality
fix(auth): resolve token refresh issue
docs(readme): update installation instructions
test(components): add unit tests for Button component
```

## Examples

❌ **Don't:**

```typescript
import { Button } from "@mui/material";
<Box sx={{ color: "#fdb813" }}>
const data: any = await response.json();
```

✅ **Do:**

```typescript
import { Button } from "@pegasus/design-system";
<Box sx={{ color: "primary.main" }}>
const data: UserResponse = await response.json();
```

## Framework References

For detailed framework reference, see:

- MUI: `.ai/llms/mui.txt`
- Next.js: `.ai/llms/nextjs.txt`
- Turborepo: `.ai/llms/turborepo.txt`
- React Testing Library: `.ai/llms/react-testing-library.txt`
- pnpm: `.ai/llms/pnpm.txt`
- Redux Toolkit: `.ai/llms/redux-toolkit.txt`
- Storybook: `.ai/llms/storybook.txt`
- TypeScript: `.ai/llms/typescript.txt`
- Vitest: `.ai/llms/vitest.txt`
- ESLint: `.ai/llms/eslint.txt`
