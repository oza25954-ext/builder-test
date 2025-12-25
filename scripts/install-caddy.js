#!/usr/bin/env node
/* eslint-disable no-console */

import { execSync } from "child_process";
import os from "os";

const platform = os.platform();
const arch = os.arch();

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
  // Map Node.js arch to Caddy arch
  let caddyArch = "amd64"; // Default to amd64 (x64)
  if (arch === "arm64") {
    caddyArch = "arm64";
  } else if (arch === "arm") {
    caddyArch = "arm";
  }

  console.log(
    `🪟 Windows detected. Architecture: ${arch} (Caddy: ${caddyArch})`,
  );
  console.log(`⬇️ Downloading Caddy binary for Windows (${caddyArch})...`);

  const downloadUrl = `https://caddyserver.com/api/download?os=windows&arch=${caddyArch}`;

  try {
    run(
      `powershell -Command "Invoke-WebRequest -Uri '${downloadUrl}' -OutFile 'caddy.exe'"`,
    );
    console.log("✅ Caddy downloaded successfully to 'caddy.exe'");
    console.log("ℹ️  To use it, run it as .\\caddy.exe or add it to your PATH");
  } catch {
    console.error("❌ Failed to download Caddy manually.");
    process.exit(1);
  }
} else {
  console.error("❌ Unsupported OS. Please install Caddy manually.");
  process.exit(1);
}

console.log("✅ Caddy installation completed");
