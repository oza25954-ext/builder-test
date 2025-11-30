# GitHub Copilot Instructions

This file provides context for GitHub Copilot to better understand and work with this codebase.

## Project Overview

Pegasus Web Next is a Next.js 16 monorepo application using Material UI v7, built with Turborepo and pnpm.

## Key Guidelines

### Material UI Usage
- Use Material UI v7 components as base
- Customize through theme in `packages/design-system/src/theme/`
- Import from `@pegasus/design-system`, not `@mui/material` directly
- Reference: `.ai/mui-reference.md` and https://mui.com/material-ui/llms.txt

### Project Structure
- Components: `packages/design-system/src/components/`
- Theme: `packages/design-system/src/theme/`
- Main app: `apps/web/`
- Import pattern: `import { Component } from "@pegasus/design-system"`

### Brand Colors
- Primary: `#fdb813` (Yellow/Gold)
- Secondary: `#fa660b` (Orange)
- Use theme palette, don't hardcode colors

### Component Development
1. Extend MUI components, don't create from scratch
2. Use TypeScript with proper types
3. Follow existing patterns in `packages/design-system/src/components/`
4. Export from `packages/design-system/src/index.ts`

## Reference Files

For detailed information, see:
- `.ai/mui-reference.md` - MUI usage patterns
- `.ai/project-context.md` - Project structure and conventions
- `.ai/README.md` - Complete AI documentation

## Code Examples

```typescript
// ✅ Correct component pattern
import { Button } from "@pegasus/design-system";
import type { ButtonProps } from "@mui/material";

export type CustomButtonProps = ButtonProps & {
  customProp?: string;
};

export const CustomButton = ({ customProp, ...props }: CustomButtonProps) => {
  return <Button {...props}>{props.children}</Button>;
};
```

