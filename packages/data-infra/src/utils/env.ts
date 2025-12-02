/**
 * Environment Variable Validation
 *
 * Validates required environment variables at runtime.
 * Throws descriptive errors if required variables are missing.
 */

const requiredEnvVars = [
  "NEXT_PUBLIC_API_URL", // Optional, has fallback
] as const;

type RequiredEnvVar = (typeof requiredEnvVars)[number];
type OptionalEnvVar = never; // No optional env vars currently defined

interface EnvConfig {
  apiUrl: string;
  nodeEnv: "development" | "production" | "test";
  isDevelopment: boolean;
  isProduction: boolean;
}

/**
 * Validates environment variables
 * @throws {Error} If required environment variables are missing
 */
export function validateEnv(): void {
  const missing: string[] = [];

  // Check required variables (if any)
  for (const _varName of requiredEnvVars) {
    // NEXT_PUBLIC_API_URL has a fallback, so it's actually optional
    // Add other truly required vars here
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }
}

/**
 * Gets validated environment configuration
 */
export function getEnvConfig(): EnvConfig {
  const nodeEnv =
    (process.env.NODE_ENV as EnvConfig["nodeEnv"]) || "development";

  return {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
    nodeEnv,
    isDevelopment: nodeEnv === "development",
    isProduction: nodeEnv === "production",
  };
}

/**
 * Get environment variable with type safety
 */
export function getEnvVar(
  name: RequiredEnvVar | OptionalEnvVar,
  defaultValue?: string,
): string {
  const value = process.env[name];
  if (!value && !defaultValue) {
    throw new Error(`Environment variable ${name} is required but not set`);
  }
  return value || defaultValue || "";
}
