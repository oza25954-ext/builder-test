/**
 * Centralized Logging Utility
 *
 * Provides structured logging with different log levels.
 * Can be extended to integrate with error tracking services (Sentry, LogRocket, etc.)
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogContext {
  [key: string]: unknown;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === "development";

  private log(level: LogLevel, message: string, context?: LogContext): void {
    const timestamp = new Date().toISOString();
    const _logEntry = {
      timestamp,
      level,
      message,
      ...(context && { context }),
    };

    // In development, log to console
    if (this.isDevelopment) {
      const consoleMethod =
        level === "error" ? "error" : level === "warn" ? "warn" : "log";
      console[consoleMethod](
        `[${level.toUpperCase()}]`,
        message,
        context || "",
      );
    }

    // In production, send to error tracking service
    // Example: Sentry.captureException(new Error(message), { extra: context });
    // Example: LogRocket.captureException(new Error(message), { extra: context });
  }

  debug(message: string, context?: LogContext): void {
    if (this.isDevelopment) {
      this.log("debug", message, context);
    }
  }

  info(message: string, context?: LogContext): void {
    this.log("info", message, context);
  }

  warn(message: string, context?: LogContext): void {
    this.log("warn", message, context);
  }

  error(message: string, error?: Error | unknown, context?: LogContext): void {
    const errorContext = {
      ...context,
      ...(error instanceof Error
        ? {
            errorName: error.name,
            errorMessage: error.message,
            errorStack: error.stack,
          }
        : { error }),
    };

    this.log("error", message, errorContext);

    // In production, send to error tracking service
    // Example: Sentry.captureException(error, { extra: errorContext });
  }
}

export const logger = new Logger();
