import { config } from "@pegasus/eslint-config/react-internal";
import { testConfig } from "@pegasus/eslint-config/react-testing";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  // Override for test files
  testConfig,
];
