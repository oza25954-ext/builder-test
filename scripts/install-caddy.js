#!/usr/bin/env node
/* eslint-disable no-console */

import { execSync } from "child_process";
import os from "os";

const platform = os.platform();

const run = (cmd) => {
  execSync(cmd, { stdio: "inherit" });
};

// Skip in CI environment (GitHub Actions, etc.)
if (process.env.CI) {
  console.log("⏭️  Skipping Caddy installation in CI environment");
  process.exit(0);
}

try {
  // Check if caddy already exists
  run("caddy version");
  console.log("✅ Caddy already installed");
  process.exit(0);
} catch (_) {
  console.log("ℹ️ Caddy not found, installing...");
}

if (platform === "darwin") {
  console.log("🍎 Installing Caddy via Homebrew (macOS)");
  run("brew install caddy");
} else if (platform === "win32") {
  console.log("🪟 Windows detected. Attempting to install Caddy via webi...");
  try {
    // Check if caddy is already in path (extra check)
    try {
      execSync("caddy version", { stdio: "ignore" });
      console.log("✅ Caddy is already installed and in PATH.");
    } catch {
      // Install via webi.ms using the requested command
      console.log("📦 Installing Caddy using webi...");
      // Using execSync with shell to support the pipe
      execSync("curl.exe https://webi.ms/caddy | powershell", {
        stdio: "inherit",
      });

      console.log(
        "✅ Caddy installed successfully via webi.\n⚠️  You may need to RESTART your terminal for the 'caddy' command to be recognized.",
      );
    }
  } catch (error) {
    console.error(
      "❌ Failed to install Caddy. Please install it manually: https://caddyserver.com/download",
    );
    console.error("Error details:", error.message);
    process.exit(1);
  }
} else {
  console.error("❌ Unsupported OS. Please install Caddy manually.");
  process.exit(1);
}

console.log("✅ Caddy installation completed");
