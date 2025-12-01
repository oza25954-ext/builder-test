import { config as baseConfig } from "./packages/config/eslint/base.js";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...baseConfig,
  {
    ignores: ["apps/**", "packages/**", "*.config.js", "*.config.mjs"],
  },
];
