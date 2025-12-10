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
- **Tests**: Always write tests for new components/features. Use Vitest + React Testing Library (`.ai/llms/vitest.txt`, `.ai/llms/react-testing-library.txt`). Test files should be `*.test.tsx` or `*.spec.tsx` next to the component.

### Prompting Checklist

- Identify app/package scope and key files to read.
- Confirm data source (RTK Query) and required cache tags/invalidations.
- Specify required states (loading/error/empty) and accessibility expectations.
- Note design system pieces to reuse (component names, theme tokens).
- **Testing**: For new components, include test file with accessibility-first queries (getByRole, getByLabelText).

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

### Testing Guidelines

**✅ DO:**

- Write tests for all new components and features
- Use Vitest + React Testing Library
- Use accessibility-first queries (`getByRole`, `getByLabelText`)
- Test user behavior, not implementation details
- Use `test-utils` from design-system for MUI components
- Mock external dependencies (RTK Query hooks, Next.js router)
- Follow Arrange-Act-Assert pattern
- Use descriptive test names

**❌ DON'T:**

- Test implementation details (internal state, props structure)
- Use `querySelector` or direct DOM access
- Skip tests for critical functionality
- Test third-party library internals
- Use `getByTestId` unless absolutely necessary

**Test File Structure:**

```tsx
// Component.test.tsx
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "../../test-utils"; // or @testing-library/react
import { Component } from "./Component";

describe("Component", () => {
  it("renders correctly", () => {
    render(<Component />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("handles user interaction", async () => {
    const handleClick = vi.fn();
    render(<Component onClick={handleClick} />);

    const button = screen.getByRole("button");
    await userEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

**Mocking Patterns:**

```tsx
// Mock RTK Query hooks
vi.mock("@pegasus/domain-booking", () => ({
  useBooking: () => ({
    data: mockBooking,
    isLoading: false,
    error: null,
  }),
}));

// Mock Next.js router (auto-mocked in setup, but can override)
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
  }),
}));
```

**Test Commands:**

```bash
pnpm test              # Run all tests
pnpm test:watch        # Watch mode
pnpm test:ui           # Vitest UI
pnpm test:coverage     # Coverage report
```

### Git Workflow

- **Branch naming**: `feature/feature-name`, `fix/bug-description`, `chore/task-name`, `docs/update`
- **Commit format**: Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`)
- **PR requirements**: All CI checks must pass (lint, type-check, test, build, audit)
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

## Testing Configuration

### Test Setup

- **Framework**: Vitest 4.x
- **Testing Library**: React Testing Library
- **Environment**: Happy DOM (lightweight DOM implementation)
- **Coverage**: @vitest/coverage-v8
- **Config Package**: `@pegasus/vitest-config`

### Test Configuration Files

Each package extends from `@pegasus/vitest-config`:

- **Base Config**: `@pegasus/vitest-config/base` - General test setup
- **React Config**: `@pegasus/vitest-config/react` - React components
- **Next.js Config**: `@pegasus/vitest-config/nextjs` - Next.js apps (includes router mocks)

### Automatic Mocks

The test setup (`@pegasus/vitest-config/setup`) automatically mocks:

- `next/router` - Legacy Next.js router
- `next/navigation` - App Router navigation
- `next/image` - Next.js Image component
- `window.matchMedia` - Media query API

### Test Utilities

- **Design System**: `@pegasus/design-system/src/test-utils` - MUI Theme Provider wrapper
- **Jest DOM Matchers**: `@testing-library/jest-dom/vitest` - Custom matchers (toBeInTheDocument, etc.)

## Framework References

For detailed framework reference, see:

- MUI: `.ai/llms/mui.txt`
- Next.js: `.ai/llms/nextjs.txt`
- Turborepo: `.ai/llms/turborepo.txt`
- React Testing Library: `.ai/llms/react-testing-library.txt`
- pnpm: `.ai/llms/pnpm.txt`
- Redux Toolkit: `.ai/llms/redux-toolkit.txt`
- Zustand: `.ai/llms/zustand.txt`
- Storybook: `.ai/llms/storybook.txt`
- TypeScript: `.ai/llms/typescript.txt`
- Vitest: `.ai/llms/vitest.txt`
- ESLint: `.ai/llms/eslint.txt`
