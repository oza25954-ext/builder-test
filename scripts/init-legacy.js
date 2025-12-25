/* eslint-disable no-console */
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const legacyDir = path.resolve(__dirname, "../legacy-web");
const legacyPackageJson = path.join(legacyDir, "package.json");

console.log("🚀 Checking submodules...");

// Check if legacy-web appears to be initialized (checking for package.json is a good proxy)
if (fs.existsSync(legacyPackageJson)) {
  console.log(
    "✅ Submodules already initialized (legacy-web found). Skipping update.",
  );
  process.exit(0);
}

try {
  console.log("🔄 Initializing submodules...");
  execSync("git submodule update --init --recursive", {
    stdio: "inherit",
    cwd: path.resolve(__dirname, ".."), // Run from root
  });
  console.log("✅ Submodules initialized successfully.");
} catch (error) {
  console.error("❌ Failed to initialize submodules:", error);
  process.exit(1);
}
