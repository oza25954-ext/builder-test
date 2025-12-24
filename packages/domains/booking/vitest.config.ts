import reactConfig from "@pegasus/vitest-config/react";
import { defineConfig, mergeConfig } from "vitest/config";

export default mergeConfig(
  reactConfig,
  defineConfig({
    // Booking domain specific config can be added here
  }),
);
