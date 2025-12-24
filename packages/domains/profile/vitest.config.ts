import { defineConfig, mergeConfig } from "vitest/config";

import reactConfig from "@pegasus/vitest-config/react";

export default mergeConfig(
  reactConfig,
  defineConfig({
    // Profile domain specific config can be added here
  }),
);
