import globals from "globals";

import { config as baseConfig, testFiles, testRules } from "./base.js";

/**
 * ESLint configuration for Vitest test files
 * Includes Vitest globals and testing library rules
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.vitest,
      },
    },
  },
  {
    files: testFiles,
    rules: testRules,
  },
];

/**
 * Export test-specific config for easy merging
 */
export const testConfig = {
  files: testFiles,
  languageOptions: {
    globals: {
      ...globals.node,
      ...globals.vitest,
    },
  },
  rules: testRules,
};
