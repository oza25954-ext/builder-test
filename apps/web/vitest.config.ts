import { defineConfig, mergeConfig } from "vitest/config";

import nextjsConfig from "@pegasus/vitest-config/nextjs";

export default mergeConfig(
  nextjsConfig,
  defineConfig({
    // Web app specific config can be added here
  }),
);
