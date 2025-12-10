import { defineConfig } from "vitest/config";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Base Vitest configuration
 * For packages that don't need React or Next.js
 */
export default defineConfig({
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: [path.join(__dirname, "setup.tsx")],
    include: ["**/*.{test,spec}.{js,ts,jsx,tsx}"],
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/.turbo/**",
      "**/coverage/**",
    ],
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
    },
  },
});
