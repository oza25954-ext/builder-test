import { defineConfig, mergeConfig } from "vitest/config";

import baseConfig from "@pegasus/vitest-config/base";

export default mergeConfig(
  baseConfig,
  defineConfig({
    // Data access package specific config can be added here
  }),
);
