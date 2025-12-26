import { nextJsConfig } from "@pegasus/eslint-config/next-js";
import { testConfig } from "@pegasus/eslint-config/react-testing";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,
  {
    rules: {
      // Allow @mui/material-nextjs in apps/web (Next.js-specific package)
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@mui/material", "@mui/system", "@mui/icons-material"],
              message:
                "Direct MUI imports are not allowed. Please use @pegasus/design-system instead. Example: import { Button } from '@pegasus/design-system'",
            },
          ],
        },
      ],
    },
  },
  // Override for test files
  testConfig,
  {
    files: ["**/*.test.{js,ts,jsx,tsx}", "**/*.spec.{js,ts,jsx,tsx}"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];
