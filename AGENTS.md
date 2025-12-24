---
alwaysApply: true
---

# Pegasus Web Next - AI Agent Instructions

**Next.js 16 monorepo with Turborepo, pnpm, MUI v7**

## Workspace Structure

- `apps/web/` - Main Next.js app (App Router)
- `packages/design-system/` - MUI v7 component library

- `packages/domains/` - Feature modules (booking, profile)

## Commands

```bash
pnpm dev              # Start dev server
pnpm build            # Build
pnpm lint             # ESLint
pnpm check-types      # TypeScript
pnpm test             # Run tests
pnpm test:watch       # Watch mode
pnpm test:ui          # Vitest UI
pnpm test:coverage    # Coverage report
```

## Code Generation Rules

### Before Generating Code

- **Read existing patterns**: Check `.ai/llms/*` references before generating code; prefer existing components and patterns.
- **Validate assumptions**: Before scaffolding, confirm:
  - Target route/page
  - Related RTK Query API slice
  - State slice
  - Design intent
- **Reuse over create**: Always check for existing components/patterns before creating new ones.

### Output Format

- Keep suggestions concise and action-oriented
- Include **file path + file type** in responses
- Avoid verbose explanations when code is self-explanatory

### Dependency Management

- **pnpm only** - Never use npm or yarn
- **Install from root**: Always run `pnpm install` from workspace root
- **Shared deps**: Add to root `package.json` with `-w` flag
- **Package-specific deps**: Use `--filter` flag for package-specific dependencies
- **Avoid new deps**: Don't suggest new dependencies without explicit approval
- **Version consistency**: Use exact versions in workspace

**Examples:**

```bash
# Shared dependency (used by multiple packages)
pnpm add react-hook-form -w

# Package-specific dependency
pnpm add @hookform/resolvers --filter @pegasus/design-system

# Development dependency
pnpm add -D @types/node --filter @pegasus/web
```

## UI & Design System

### MUI Import Rules

**✅ DO:**

- Import from `@pegasus/design-system` (components)
- Import types from `@mui/material` when needed: `import type { ButtonProps } from '@mui/material'`
- Use theme tokens: `theme.palette.primary.main`, `theme.palette.secondary.main`
- Use `sx` prop for styling (CSS-in-JS only approach)

**❌ DON'T:**

- Import components from `@mui/material` directly
- Hardcode colors (e.g., `#fdb813`, `#fa660b`)
- Use inline styles
- Use CSS modules or styled-components

**Theme Colors:**

- Primary: `theme.palette.primary.main` (#fdb813)
- Secondary: `theme.palette.secondary.main` (#fa660b)

### Styling Guidelines

- Use `sx` prop exclusively for styling
- Reference theme tokens, never hardcode values
- Ensure semantic HTML with proper roles and labels for accessibility

**Examples:**

```typescript
// ❌ Don't
import { Button } from "@mui/material";
<Box sx={{ color: "#fdb813" }}>

// ✅ Do
import { Button } from "@pegasus/design-system";
<Box sx={{ color: "primary.main" }}>
```

## Storybook

### Import Rules

**✅ DO:**

- Import `Meta` and `StoryObj` from `@storybook/nextjs-vite`: `import type { Meta, StoryObj } from "@storybook/nextjs-vite";`

**❌ DON'T:**

- Import from `@storybook/react`

## TypeScript

### Type System

- **Strict mode**: Enabled by default
- **Type-only imports**: Use `import type { ... }` for types
- **Object types**: Use `interface` for object shapes
- **Union/utility types**: Use `type` for unions, intersections, and utility types
- **No `any`**: Avoid `any` type; use proper types or `unknown`

### Import Rules

- **Max depth**: Maximum 2 levels of relative imports
- **Prefer path aliases**: Use workspace path aliases when available
- **Type imports**: Separate type imports from value imports

**Examples:**

```typescript
// ✅ Correct
import type { ButtonProps } from "@mui/material";
import { Button } from "@pegasus/design-system";

// ❌ Don't
import { Button, type ButtonProps } from "@mui/material";
const data: any = await response.json();
```

## API & State Management

### Data Fetching

- **API routes**: Next.js API routes in `apps/web/app/api/*`

- **Cache tags**: Properly define and use cache tags for invalidation

### API Patterns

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

### State Handling

- **Loading states**: Always handle loading states
- **Error states**: Standardize error handling
- **Empty states**: Provide meaningful empty state UI
- **Cache invalidation**: Use proper tag invalidation strategies

## Testing

### Testing Requirements

- **Mandatory**: Write tests for all new components and features
- **Framework**: Vitest 4.x + React Testing Library
- **Test files**: `*.test.tsx` or `*.spec.tsx` next to the component
- **Environment**: Happy DOM (lightweight DOM implementation)
- **Coverage**: @vitest/coverage-v8

### Testing Guidelines

**✅ DO:**

- Write tests for all new components and features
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

### Test Configuration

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

### Test Examples

```tsx
// Component.test.tsx
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "../../test-utils";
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

### Mocking Patterns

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

## File Naming Conventions

- **Components**: `PascalCase.tsx` (e.g., `Button.tsx`, `Header.tsx`)
- **Hooks**: `camelCase` with `use` prefix (e.g., `useAuth.ts`, `useBooking.ts`)
- **Types**: `ComponentName.types.ts` or collocated with component
- **Utils**: `camelCase.ts` (e.g., `formatDate.ts`, `validators.ts`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`)

## Git Workflow

### Branch Naming

- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `chore/task-name` - Maintenance tasks
- `docs/update` - Documentation updates

### Commit Format

Use strict, descriptive commit messages. While not enforced by linting, following a standard format helps changelog generation and history readability.

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code refactoring
- `test:` - Tests
- `chore:` - Maintenance

**Examples:**

```bash
feat(booking): add cancellation functionality
fix(auth): resolve token refresh issue
docs(readme): update installation instructions
test(components): add unit tests for Button component
```

### PR Requirements

- All CI checks must pass: lint, type-check, test, build, audit
- Use provided PR template in `.github/PULL_REQUEST_TEMPLATE.md`
- Pre-commit hooks: Husky configured for linting and formatting

## Prompting Checklist

When requesting code generation, consider:

1. **Scope identification**: Identify app/package scope and key files to read
2. **Data source**: Confirm RTK Query usage and required cache tags/invalidations
3. **State requirements**: Specify required states (loading/error/empty) and accessibility expectations
4. **Design system**: Note design system pieces to reuse (component names, theme tokens)
5. **Testing**: For new components, include test file with accessibility-first queries

## Framework References

For detailed framework reference, see `.ai/llms/` directory:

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
