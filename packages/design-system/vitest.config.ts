import { defineConfig, mergeConfig } from "vitest/config";

import reactConfig from "@pegasus/vitest-config/react";

export default mergeConfig(
  reactConfig,
  defineConfig({
    // Design system specific config can be added here
  }),
);
