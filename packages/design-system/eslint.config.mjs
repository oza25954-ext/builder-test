import { config } from "@pegasus/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    // Design system package is allowed to import MUI directly
    rules: {
      "no-restricted-imports": "off",
    },
  },
];
