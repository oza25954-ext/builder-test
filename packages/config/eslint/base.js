import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import importPlugin from "eslint-plugin-import";
import tseslint from "typescript-eslint";
import globals from "globals";

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const config = [
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  {
    plugins: {
      turbo: turboPlugin,
      import: importPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
      // Allow unused variables that start with underscore
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Restrict relative imports: only allow 2-level (../../) within same package
      // 3+ levels require absolute imports for cross-package imports
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../../../*", "../../../../*", "../../../../../*"],
              message:
                "Relative imports with 3+ levels are not allowed. Use absolute imports (e.g., @pegasus/domain-booking) for cross-package imports. Only 2-level relative imports (../../) are allowed within the same package.",
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      ".next/**",
      ".turbo/**",
      "node_modules/**",
      "storybook-static/**",
      "dist/**",
      "build/**",
      "*.config.js",
      "*.config.mjs",
      "eslint.config.mjs",
      "lint-staged.config.js",
      "turbo.json",
      "package.json",
      "package-lock.json",
      "pnpm-lock.yaml",
      "pnpm-workspace.yaml",
    ],
  },
];
