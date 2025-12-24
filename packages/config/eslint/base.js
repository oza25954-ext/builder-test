import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import importPlugin from "eslint-plugin-import";
import preferArrowPlugin from "eslint-plugin-prefer-arrow";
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
      "prefer-arrow": preferArrowPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
      // Circular dependency detection
      "import/no-cycle": ["error", { maxDepth: Infinity }],
      "import/no-self-import": "error",
      // Allow unused variables that start with underscore
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Enforce arrow functions and disallow function declarations
      "prefer-arrow/prefer-arrow-functions": [
        "warn",
        {
          classPropertiesAllowed: false,
          disallowPrototype: true,
          singleReturnOnly: false,
          allowStandaloneDeclarations: false,
        },
      ],
      // Encourage callbacks as arrows
      "prefer-arrow-callback": [
        "error",
        { allowNamedFunctions: false, allowUnboundThis: true },
      ],
      // Prefer function expressions over declarations
      "func-style": ["error", "expression", { allowArrowFunctions: true }],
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
      // Disallow hardcoded colors in styled components and other styles
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Literal[value=/^#([A-Fa-f0-9]{3}){1,2}$|^rgb\\(|^rgba\\(|^hsl\\(/]",
          message:
            "Do not use hardcoded colors. Use theme colors (e.g., theme.palette.text.primary) instead.",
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
  {
    // Prevent circular dependencies and enforce domain boundaries
    files: ["packages/domains/*/src/**/*"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../../../*", "../../../../*", "../../../../../*"],
              message:
                "Relative imports with 3+ levels are not allowed. Use absolute imports (e.g., @pegasus/domain-booking) for cross-package imports.",
            },
            {
              group: ["@pegasus/domain-*"],
              message:
                "Cross-domain imports are not allowed to prevent circular dependencies and maintain modularity. Domains should be independent.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/palette.ts"],
    rules: {
      "no-restricted-syntax": "off",
    },
  },
];
