import baseConfig from "@pegasus/vitest-config/base";
import { defineConfig, mergeConfig } from "vitest/config";

export default mergeConfig(
  baseConfig,
  defineConfig({
    test: {
      name: "@pegasus/utils",
    },
  }),
);
