import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import perfectionist from "eslint-plugin-perfectionist";
import turboPlugin from "eslint-plugin-turbo";
import globals from "globals";
import tseslint from "typescript-eslint";

/**
 * Shared constants and restrictions
 */
export const relativeImportRestriction = {
  group: ["../../../*", "../../../../*", "../../../../../*"],
  message:
    "Relative imports with 3+ levels are not allowed. Use absolute imports for cross-package imports. Only 2-level relative imports (../../) are allowed within the same package.",
};

export const muiRestriction = {
  group: [
    "@mui/material",
    "@mui/material/**",
    "@mui/system",
    "@mui/system/**",
    "@mui/icons-material",
    "@mui/icons-material/**",
    "@mui/lab",
    "@mui/lab/**",
  ],
  message:
    "Direct MUI imports are not allowed. Please use @pegasus/design-system instead. Example: import { Button } from '@pegasus/design-system'",
};

export const crossDomainRestriction = {
  group: ["@pegasus/domain-*"],
  message:
    "Cross-domain imports are not allowed to prevent circular dependencies and maintain modularity. Domains should be independent.",
};

export const testFiles = [
  "**/*.test.{js,ts,jsx,tsx}",
  "**/*.spec.{js,ts,jsx,tsx}",
];

export const testRules = {
  "@typescript-eslint/no-explicit-any": "off",
  "@typescript-eslint/no-unused-vars": [
    "error",
    {
      varsIgnorePattern: "^_|^(mock|test|spec)",
      argsIgnorePattern: "^_",
      caughtErrorsIgnorePattern: "^_",
    },
  ],
};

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
      perfectionist,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",

      // --- Safety & Best Practices ---
      "no-console": ["warn", { allow: ["warn", "error"] }],
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-param-reassign": "error",
      "no-unneeded-ternary": "error",

      // --- TypeScript ---
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      // --- Import Safety ---
      "import/no-cycle": ["error", { maxDepth: Infinity }],
      "import/no-self-import": "error",

      // --- Sorting & Consistency (Perfectionist) ---
      "perfectionist/sort-imports": [
        "error",
        {
          type: "natural",
          order: "asc",
          groups: [
            "type",
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "side-effect",
            "unknown",
          ],
          internalPattern: ["^@pegasus/.*"],
        },
      ],
      "perfectionist/sort-named-imports": [
        "error",
        {
          type: "natural",
          order: "asc",
        },
      ],
      "perfectionist/sort-exports": [
        "error",
        {
          type: "natural",
          order: "asc",
        },
      ],

      // --- Global Restrictions ---
      "no-restricted-imports": [
        "error",
        {
          patterns: [relativeImportRestriction],
        },
      ],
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
    // MUI Restriction for everyone EXCEPT design-system
    ignores: ["**/packages/design-system/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [relativeImportRestriction, muiRestriction],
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
      "coverage/**",
      "*.config.js",
      "*.config.mjs",
      "eslint.config.mjs",
      "lint-staged.config.js",
      "turbo.json",
      "package.json",
      "package-lock.json",
      "pnpm-lock.yaml",
      "pnpm-workspace.yaml",
      "scripts/install-caddy.js",
    ],
  },
  {
    // Enforce domain boundaries & preserve relative import rules
    files: ["**/packages/domains/*/src/**/*"],
    ignores: ["**/packages/domains/profile/src/**/*"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            relativeImportRestriction,
            crossDomainRestriction,
            muiRestriction,
          ],
        },
      ],
    },
  },
  {
    // Profile domain exception: allow self-import
    files: ["**/packages/domains/profile/src/**/*"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            relativeImportRestriction,
            muiRestriction,
            {
              group: ["@pegasus/domain-*", "!@pegasus/domain-profile"],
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
