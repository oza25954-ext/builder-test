import { nextJsConfig } from "@pegasus/eslint-config/next-js";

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
];
