/* eslint-disable no-console */
import { execSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const legacyDir = path.resolve(__dirname, "../legacy-web");
const npmrcPath = path.join(legacyDir, ".npmrc");
const lockFilePath = path.join(legacyDir, "package-lock.json");

// Nexus configuration to be temporarily added
const NEXUS_CONFIG = `# registry=http://npm-registry.vm.pozitron.com:4873

registry=https://nexus.commencis.com/repository/npm-group/
//nexus.commencis.com/repository/npm-group/:username=pegasus-external-wfe
//nexus.commencis.com/repository/npm-group/:_password=WUk1aEFzZUF5RzNUeHBo
//nexus.commencis.com/repository/npm-group/:always-auth=true
`;

console.log(`🚀 Starting Legacy Web Install in ${legacyDir}...`);

// Check if node_modules already exists
const nodeModulesPath = path.join(legacyDir, "node_modules");
if (fs.existsSync(nodeModulesPath)) {
  console.log(
    "ℹ️  node_modules already exists in legacy-web. Skipping install.",
  );
  process.exit(0);
}

// 1. Delete package-lock.json
if (fs.existsSync(lockFilePath)) {
  console.log("🗑️  Deleting package-lock.json...");
  fs.unlinkSync(lockFilePath);
} else {
  console.log("ℹ️  package-lock.json not found, skipping delete.");
}

// 2. Backup and Update .npmrc (.nvmrc was mentioned but the content looks like .npmrc)
let originalNpmrcContent = "";
if (fs.existsSync(npmrcPath)) {
  console.log("💾 Backing up .npmrc...");
  originalNpmrcContent = fs.readFileSync(npmrcPath, "utf8");
}

console.log("📝 Updating .npmrc with Nexus config...");
fs.writeFileSync(npmrcPath, NEXUS_CONFIG);

// 3. Run install
try {
  console.log("📦 Running npm install with Node 12...");

  const isWindows = os.platform() === "win32";
  let installCommand;

  if (isWindows) {
    // Best effort for Windows:
    // 1. Try to switch to Node 12.
    // 2. If missing, install Node 12 then switch.
    // 3. Finally run npm install.
    installCommand =
      "(nvm use 12 || (nvm install 12 && nvm use 12)) && npm install";
  } else {
    // macOS/Linux: use nvm exec to run in ephemeral environment
    // We explicitly cd into legacyDir inside the shell command to ensure correct context for nvm
    installCommand = `/bin/bash -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && cd "${legacyDir}" && nvm exec 12 npm install'`;
  }

  // Execute the command
  // Note: For Windows we might need shell: true default of execSync, but let's be explicit if needed.
  // For macOS command is already wrapped in bash -c.

  if (isWindows) {
    execSync(installCommand, {
      cwd: legacyDir,
      stdio: "inherit",
      shell: "cmd.exe",
    });
  } else {
    // For macOS/Linux, the command itself handles the cd and environment
    execSync(installCommand, {
      stdio: "inherit",
    });
  }

  console.log("✅ npm install completed successfully.");
} catch (error) {
  console.error("❌ npm install failed:", error);
  // Even if failed, we should try to restore .npmrc
} finally {
  // 4. Restore .npmrc
  console.log("RxRestoring original .npmrc...");
  if (originalNpmrcContent) {
    fs.writeFileSync(npmrcPath, originalNpmrcContent);
  } else {
    // If it didn't exist before, maybe we should delete it?
    // For now, let's assume we revert to empty or delete if it wasn't there.
    // However, usually projects have one. If it didn't exist, we delete our created one.
    console.log("🗑️  Removing temporary .npmrc...");
    fs.unlinkSync(npmrcPath);
  }
}

console.log("✨ Legacy Web Install Script Finished.");
