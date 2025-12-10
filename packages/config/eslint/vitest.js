import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import globals from "globals";
import { config as baseConfig } from "./base.js";

/**
 * ESLint configuration for Vitest test files
 * Includes Vitest globals and testing library rules
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...baseConfig,
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.vitest,
      },
    },
  },
  {
    files: ["**/*.test.{js,ts,jsx,tsx}", "**/*.spec.{js,ts,jsx,tsx}"],
    rules: {
      // Allow any type in test files for mocks
      "@typescript-eslint/no-explicit-any": "off",
      // Allow unused variables in tests (for test data)
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_|^(mock|test|spec)",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
];

/**
 * Export test-specific config for easy merging
 */
export const testConfig = {
  files: ["**/*.test.{js,ts,jsx,tsx}", "**/*.spec.{js,ts,jsx,tsx}"],
  languageOptions: {
    globals: {
      ...globals.node,
      ...globals.vitest,
    },
  },
  rules: {
    // Allow any type in test files for mocks
    "@typescript-eslint/no-explicit-any": "off",
    // Allow unused variables in tests (for test data)
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        varsIgnorePattern: "^_|^(mock|test|spec)",
        argsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
      },
    ],
  },
};
