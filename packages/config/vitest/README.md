# @pegasus/vitest-config

Shared Vitest configuration for Pegasus monorepo.

## Usage

### Base Config (No React)

For packages that don't use React:

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import { mergeConfig } from "vitest/config";
import baseConfig from "@pegasus/vitest-config/base";

export default mergeConfig(
  baseConfig,
  defineConfig({
    // Your custom config
  }),
);
```

### React Config

For packages that use React:

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import { mergeConfig } from "vitest/config";
import reactConfig from "@pegasus/vitest-config/react";

export default mergeConfig(
  reactConfig,
  defineConfig({
    // Your custom config
  }),
);
```

### Next.js Config

For Next.js applications:

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import { mergeConfig } from "vitest/config";
import nextjsConfig from "@pegasus/vitest-config/nextjs";

export default mergeConfig(
  nextjsConfig,
  defineConfig({
    // Your custom config
  }),
);
```

### Setup File

The setup file is automatically included in all configs. It includes:

- `@testing-library/jest-dom` matchers
- Next.js router mocks
- Next.js navigation mocks
- Next.js Image component mock
- window.matchMedia mock

## Exports

- `@pegasus/vitest-config` - Base config (default)
- `@pegasus/vitest-config/base` - Base config
- `@pegasus/vitest-config/react` - React config
- `@pegasus/vitest-config/nextjs` - Next.js config
- `@pegasus/vitest-config/setup` - Setup file (if needed directly)
