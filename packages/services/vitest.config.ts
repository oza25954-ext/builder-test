import baseConfig from "@pegasus/vitest-config/base";
import { defineConfig, mergeConfig } from "vitest/config";

export default mergeConfig(
  baseConfig,
  defineConfig({
    // Data access package specific config can be added here
  }),
);
