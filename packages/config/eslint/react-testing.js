import pluginTestingLibrary from "eslint-plugin-testing-library";
import globals from "globals";

import { testFiles, testRules } from "./base.js";
import { config as reactInternalConfig, reactRules } from "./react-internal.js";

/**
 * ESLint configuration for React Testing Library test files
 * Includes React, Vitest globals, and testing library best practices
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...reactInternalConfig,
  {
    languageOptions: {
      globals: {
        ...globals.vitest,
      },
    },
  },
  {
    plugins: {
      "testing-library": pluginTestingLibrary,
    },
    rules: {
      // Testing Library recommended rules for React
      ...(pluginTestingLibrary.configs.react?.rules || {}),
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
      ...globals.vitest,
    },
  },
  plugins: {
    "testing-library": pluginTestingLibrary,
  },
  rules: {
    ...reactRules,
    // Testing Library rules from recommended config
    ...pluginTestingLibrary.configs.react.rules,
    ...testRules,
  },
};
