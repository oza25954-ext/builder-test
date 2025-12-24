import nextjsConfig from "@pegasus/vitest-config/nextjs";
import { defineConfig, mergeConfig } from "vitest/config";

export default mergeConfig(
  nextjsConfig,
  defineConfig({
    // Web app specific config can be added here
  }),
);
