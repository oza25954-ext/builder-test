import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import importPlugin from "eslint-plugin-import";
import tseslint from "typescript-eslint";

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const config = [
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  {
    plugins: {
      turbo: turboPlugin,
      import: importPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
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
      // Import order: group imports by type (external, internal, relative)
      "import/order": [
        "error",
        {
          groups: [
            "builtin", // Node.js built-in modules
            "external", // External packages (node_modules)
            "internal", // Internal packages (@pegasus/*)
            ["parent", "sibling"], // Relative imports (../)
            "index", // Same directory (./)
            "type", // Type imports
          ],
          "newlines-between": "always",
          alphabetize: {
            order: "asc",
            caseInsensitive: false,
          },
          pathGroups: [
            {
              pattern: "@pegasus/**",
              group: "internal",
              position: "before",
            },
          ],
          pathGroupsExcludedImportTypes: ["builtin", "type"],
          distinctGroup: false,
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
    ],
  },
];
