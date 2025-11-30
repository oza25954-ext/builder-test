# VS Code Copilot Instructions

This file provides context for VS Code Copilot to better understand this codebase.

## Quick Reference

### Material UI
- Version: v7
- Documentation: https://mui.com/material-ui/llms.txt
- Project reference: `.ai/mui-reference.md`
- Import from: `@pegasus/design-system`

### Project Structure
- Monorepo with Turborepo
- UI components: `packages/design-system/src/components/`
- Theme: `packages/design-system/src/theme/`
- Main app: `apps/web/`

### Key Patterns
1. Extend MUI components, don't replace
2. Use theme colors from `packages/design-system/src/theme/palette.ts`
3. Import from `@pegasus/design-system` package
4. Follow TypeScript conventions

### Brand Colors
- Primary: `#fdb813`
- Secondary: `#fa660b`
- Use theme, not hardcoded values

## Detailed Documentation

See `.ai/` directory for comprehensive AI assistant documentation:
- `mui-reference.md` - MUI usage and patterns
- `project-context.md` - Project structure and guidelines
- `README.md` - AI documentation overview

