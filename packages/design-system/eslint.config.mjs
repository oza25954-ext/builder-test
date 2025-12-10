import { config } from "@pegasus/eslint-config/react-internal";
import { testConfig } from "@pegasus/eslint-config/react-testing";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    rules: {
      // Design system package is allowed to import MUI directly
      // But framework-specific imports are forbidden to maintain framework-agnostic design
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["next/*"],
              message:
                "Framework-specific imports are not allowed in @pegasus/design-system. This package must remain framework-agnostic. Framework-specific code should be in the application layer (apps/web).",
            },
          ],
        },
      ],
    },
  },
  // Override for test files
  testConfig,
];
