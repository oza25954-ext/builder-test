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
  try {
    // Check if Chocolatey is installed
    run("choco --version");
  } catch (_) {
    console.log("🍫 Chocolatey not found, installing...");
    // Install Chocolatey
    run(
      "powershell -NoProfile -InputFormat None -ExecutionPolicy Bypass -Command \"[System.Net.ServicePointManager]::SecurityProtocol = 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))\"",
    );
  }

  console.log("🪟 Installing Caddy via Chocolatey (Windows)");
  try {
    run("choco install caddy -y");
  } catch (_) {
    console.log("🔄 Retrying with absolute path...");
    run("C:\\ProgramData\\chocolatey\\bin\\choco.exe install caddy -y");
  }
} else {
  console.error("❌ Unsupported OS. Please install Caddy manually.");
  process.exit(1);
}

console.log("✅ Caddy installation completed");
