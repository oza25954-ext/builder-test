import { config as reactTestingConfig } from "@pegasus/eslint-config/react-testing";
import { testFiles } from "@pegasus/eslint-config/base";

export default [
  ...reactTestingConfig,
  {
    files: testFiles,
    rules: {
      // Allow any type in setup files for mocks
      "@typescript-eslint/no-explicit-any": "off",
      // Allow manual cleanup in setup files (vitest setup is special)
      "testing-library/no-manual-cleanup": "off",
      // Disable jsx-a11y rules for test mocks
      "jsx-a11y/alt-text": "off",
    },
  },
];
