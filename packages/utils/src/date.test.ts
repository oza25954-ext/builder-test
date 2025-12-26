import { describe, expect, it, vi } from "vitest";

import { formatDate } from "./date";

describe("formatDate", () => {
  it("formats ISO string to DD.MM.YYYY by default", () => {
    const date = "2024-12-24T10:00:00Z";
    expect(formatDate(date)).toBe("24.12.2024");
  });

  it("handles Date objects", () => {
    const date = new Date(2024, 11, 24); // December 24
    expect(formatDate(date)).toBe("24.12.2024");
  });

  it("supports different locales", () => {
    const date = "2024-12-24T10:00:00Z";
    // US format usually MM/DD/YYYY, but Intl.DateTimeFormat with numeric/2-digit might vary by environment
    // For our specific implementation which uses day:2-digit, month:2-digit, year:numeric
    const result = formatDate(date, "en-US");
    expect(result).toMatch(/12.24.2024/);
  });

  it("returns empty string for invalid dates", () => {
    expect(formatDate("invalid-date")).toBe("");
    expect(formatDate("")).toBe("");
  });

  it("handles error cases gracefully", () => {
    // Mock console.error to avoid noise in test output
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    // Mock Intl.DateTimeFormat to throw an error to test catch block
    const originalDateTimeFormat = Intl.DateTimeFormat;
    global.Intl.DateTimeFormat = class MockDateTimeFormat {
      constructor() {
        throw new Error("Formatting error");
      }
    } as typeof Intl.DateTimeFormat;

    const result = formatDate("2024-12-24T10:00:00Z");
    expect(result).toBe("");
    expect(consoleSpy).toHaveBeenCalledWith(
      "Error formatting date:",
      expect.any(Error),
    );

    // Restore
    global.Intl.DateTimeFormat = originalDateTimeFormat;
    consoleSpy.mockRestore();
  });
});
