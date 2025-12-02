export default {
  "*.{js,ts,jsx,tsx}": [
    // ESLint v9 auto-discovers config files from the file's directory
    "eslint --fix --max-warnings=0 --no-ignore",
    "prettier --write",
  ],
};
