import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReact from "eslint-plugin-react";
import pluginTestingLibrary from "eslint-plugin-testing-library";
import globals from "globals";
import { config as baseConfig } from "./base.js";

/**
 * ESLint configuration for React Testing Library test files
 * Includes React, Vitest globals, and testing library best practices
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...baseConfig,
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.node,
        ...globals.browser,
        ...globals.vitest,
      },
    },
  },
  {
    plugins: {
      "react-hooks": pluginReactHooks,
      "testing-library": pluginTestingLibrary,
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      // Testing Library recommended rules for React
      ...(pluginTestingLibrary.configs.react?.rules || {}),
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
      ...globals.browser,
      ...globals.vitest,
    },
  },
  plugins: {
    "react-hooks": pluginReactHooks,
    "testing-library": pluginTestingLibrary,
  },
  settings: { react: { version: "detect" } },
  rules: {
    ...pluginReactHooks.configs.recommended.rules,
    "react/react-in-jsx-scope": "off",
    // Testing Library rules from recommended config
    ...pluginTestingLibrary.configs.react.rules,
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
