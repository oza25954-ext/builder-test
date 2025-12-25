/* eslint-disable no-console */
import { spawn } from "child_process";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isWindows = os.platform() === "win32";
const legacyDir = path.resolve(__dirname, "../legacy-web");

console.log(`🚀 Starting Legacy Web in ${legacyDir}...`);

let command;
let args;
let useShell;

if (isWindows) {
  console.log("ℹ️  Running on Windows. Using current active Node.js version.");
  console.log(
    "⚠️  Ensure you are using Node 12 for the legacy app if required.",
  );

  // On Windows, use npm instead of yarn
  command = "npm";
  args = ["run", "dev"];
  useShell = true;
} else {
  // macOS/Linux: Attempt to use nvm to run with Node 12
  console.log("🍎 macOS/Linux detected. Attempting to use nvm (Node 12)...");

  command = "/bin/bash";
  args = [
    "-c",
    'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm exec 12 npm run dev',
  ];
  useShell = false;
}

const child = spawn(command, args, {
  cwd: legacyDir,
  stdio: "inherit",
  shell: useShell,
});

child.on("error", (err) => {
  console.error("❌ Failed to start legacy app:", err);
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code || 0);
});
