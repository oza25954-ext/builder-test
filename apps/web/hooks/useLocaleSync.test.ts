/** @vitest-environment happy-dom */
import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useLocaleSync } from "./useLocaleSync";

const mockRefresh = vi.fn();

vi.mock("../i18n/routing", () => ({
  useRouter: () => ({
    push: vi.fn(),
    prefetch: vi.fn(),
    refresh: mockRefresh,
    replace: vi.fn(),
  }),
}));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
}));

describe("useLocaleSync", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    // Clear cookies
    document.cookie = "";
  });

  afterEach(() => {
    localStorage.clear();
    document.cookie = "";
  });

  it("returns current locale", () => {
    const { result } = renderHook(() => useLocaleSync());
    expect(result.current.currentLocale).toBe("en");
  });

  it("updates localStorage when setLocale is called", async () => {
    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      expect(localization).toBeTruthy();
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });
  });

  it("sets NEXT_LOCALE cookie when setLocale is called", async () => {
    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      expect(document.cookie).toContain("NEXT_LOCALE=tr");
    });
  });

  it("calls router.refresh when setLocale is called", async () => {
    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      expect(mockRefresh).toHaveBeenCalledTimes(1);
    });
  });

  it("handles existing LOCALIZATION in localStorage", async () => {
    localStorage.setItem(
      "LOCALIZATION",
      JSON.stringify({ value: { Language: "en", other: "data" } }),
    );

    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
        expect(parsed.value.other).toBe("data");
      }
    });
  });

  it("handles invalid JSON in localStorage gracefully", async () => {
    localStorage.setItem("LOCALIZATION", "invalid-json");

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      expect(localization).toBeTruthy();
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it("creates LOCALIZATION if it doesn't exist", async () => {
    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      expect(localization).toBeTruthy();
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });
  });

  it("covers branch when localizationStr is null and value exists", async () => {
    // This tests: localizationStr ? ... : { value: {} } -> false branch
    // Then: if (!localization.value) -> false branch (value exists as {})
    const { result } = renderHook(() => useLocaleSync());

    // When LOCALIZATION doesn't exist, it creates { value: {} }
    // Then !localization.value is false because {} is truthy
    result.current.updateSyncState("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      expect(localization).toBeTruthy();
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value).toBeDefined();
        expect(parsed.value.Language).toBe("tr");
      }
    });
  });

  it("handles missing value property in LOCALIZATION", async () => {
    localStorage.setItem("LOCALIZATION", JSON.stringify({}));

    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });
  });

  it("handles empty string in LOCALIZATION", async () => {
    localStorage.setItem("LOCALIZATION", "");

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      expect(localization).toBeTruthy();
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });

    consoleSpy.mockRestore();
  });

  it("handles LOCALIZATION with null value property", async () => {
    localStorage.setItem("LOCALIZATION", JSON.stringify({ value: null }));

    const { result } = renderHook(() => useLocaleSync());

    result.current.setLocale("tr");

    await waitFor(() => {
      const localization = localStorage.getItem("LOCALIZATION");
      if (localization) {
        const parsed = JSON.parse(localization);
        expect(parsed.value.Language).toBe("tr");
      }
    });
  });

  it("updateSyncState returns early when window is undefined", () => {
    const { result, unmount } = renderHook(() => useLocaleSync());

    // Get the updateSyncState function
    const updateSyncState = result.current.updateSyncState;

    // Unmount to clean up React DOM
    unmount();

    // Store original window
    const originalWindow = globalThis.window;

    // Mock window as undefined
    Object.defineProperty(globalThis, "window", {
      value: undefined,
      writable: true,
      configurable: true,
    });

    // Mock localStorage to verify it's not called
    const localStorageSpy = vi.spyOn(Storage.prototype, "setItem");

    // Call updateSyncState - it should return early and not call localStorage
    updateSyncState("tr");

    // Verify localStorage was not called because window is undefined
    expect(localStorageSpy).not.toHaveBeenCalled();

    // Restore
    Object.defineProperty(globalThis, "window", {
      value: originalWindow,
      writable: true,
      configurable: true,
    });
    localStorageSpy.mockRestore();
  });
});
