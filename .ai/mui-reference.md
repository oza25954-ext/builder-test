# Material UI Reference for AI Assistants

This project uses **Material UI v7** for all UI components. This document provides AI assistants with essential context about MUI usage in this project.

## Official Resources

- **MUI Documentation**: https://mui.com/material-ui/
- **MUI LLMs Reference**: https://mui.com/material-ui/llms.txt
- **MUI Next.js Integration**: https://mui.com/material-ui/integrations/nextjs/

## Project-Specific MUI Configuration

### Theme Location

- Theme files: `packages/shared/ui/src/theme/`
- Palette: `packages/shared/ui/src/theme/palette.ts`
- Typography: `packages/shared/ui/src/theme/typography.ts`
- Components: `packages/shared/ui/src/theme/components.ts`
- Main theme: `packages/shared/ui/src/theme/index.ts`

### Theme Provider

- Provider component: `PegasusThemeProvider`
- Location: `packages/shared/ui/src/providers/PegasusThemeProvider.tsx`
- Usage:
  - Wrap app with `PegasusThemeProvider` in `apps/web/app/layout.tsx`
  - Used in Storybook via `@storybook/addon-themes` in `.storybook/preview.ts`
  - Used in domain packages for consistent theming

### Brand Colors (Pegasus Airlines)

- **Primary**: `#fdb813` (Yellow/Gold)
- **Secondary**: `#fa660b` (Orange)
- **Error**: `#ff1d1e` (Red)
- **Success**: `#80c313` (Green)
- **Info**: `#44a4f3` (Blue)

### Component Patterns

1. **Custom Components**: Located in `packages/shared/ui/src/components/`
   - Extend MUI components with Pegasus-specific props
   - Example: `Button` extends `MUIButtonProps`

2. **Default Props**: Configured in `packages/shared/ui/src/theme/components.ts`
   - TextField: `size="small"`, `variant="outlined"`

3. **Import Pattern**:
   ```typescript
   import { Button } from "@pegasus/ui";
   // NOT: import { Button } from "@mui/material";
   ```

## Next.js Integration

- Using `@mui/material-nextjs/v16-appRouter` for App Router support
- `AppRouterCacheProvider` is required for server-side rendering
- All MUI components must be wrapped in `PegasusThemeProvider`

## Common MUI Components Used

- `Button` - Customized as `PegasusButton`
- `TextField` - With default props configured
- `ThemeProvider` - Wrapped in `PegasusThemeProvider`
- `CssBaseline` - Included in theme provider
- Layout components (Header, Footer, PageContainer)

## Storybook Integration

- Storybook location: `apps/storybook/`
- Theme: All stories use `PegasusThemeProvider` via `@storybook/addon-themes`
- Story files: `apps/storybook/src/stories/*.stories.ts`
- Configuration: `.storybook/preview.ts` - uses `withThemeFromJSXProvider`
- Commands: `pnpm storybook` (dev), `pnpm build-storybook` (build)

## Best Practices for AI Assistants

1. **Always check MUI docs first**: https://mui.com/material-ui/llms.txt
2. **Extend, don't replace**: Extend MUI components, don't create from scratch
3. **Use theme colors**: Reference `packages/shared/ui/src/theme/palette.ts` for colors
4. **Follow patterns**: Check existing components in `packages/shared/ui/src/components/`
5. **Import from package**: Use `@pegasus/ui` for shared components, not `@mui/material` directly
6. **Domain components**: Domain-specific components go in `packages/domains/{domain}/src/components/`

## When Creating New Components

1. Check if MUI has a similar component
2. Extend the MUI component with custom props
3. Use theme colors from palette
4. Export from `packages/shared/ui/src/index.ts`
5. Add to appropriate component directory
6. Create Storybook stories in `apps/storybook/src/stories/` for visual testing
