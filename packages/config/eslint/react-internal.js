import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

import { config as baseConfig } from "./base.js";

export const reactRules = {
  ...pluginReactHooks.configs["recommended-latest"].rules,
  "react/react-in-jsx-scope": "off",
  "react/jsx-no-leaked-render": ["error", { validStrategies: ["ternary"] }],
  "react/boolean-prop-naming": [
    "warn",
    {
      rule: "^(is|has|should|can|did|will)[A-Z]([A-Za-z0-9]?)+",
      validateNested: true,
    },
  ],
};

/**
 * A custom ESLint configuration for libraries that use React.
 *
 * @type {import("eslint").Linter.Config[]} */
export const config = [
  ...baseConfig,
  pluginReact.configs.flat.recommended,
  {
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
  },
  {
    plugins: {
      "react-hooks": pluginReactHooks,
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...reactRules,
    },
  },
];
