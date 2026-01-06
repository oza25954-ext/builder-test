import { cookies } from "next/headers";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { defaultLocale } from "@pegasus/i18n";

import { getUserLocale, setUserLocale } from "./locale";

vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

describe("locale i18n", () => {
  const mockCookies = {
    get: vi.fn(),
    set: vi.fn(),
  } as unknown as Awaited<ReturnType<typeof cookies>>;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(cookies).mockImplementation(async () => mockCookies);
  });

  describe("getUserLocale", () => {
    it("returns default locale when no cookie is set", async () => {
      vi.mocked(mockCookies.get).mockReturnValue(undefined);
      const locale = await getUserLocale();
      expect(locale).toBe(defaultLocale);
    });

    it("returns locale from cookie when set", async () => {
      vi.mocked(mockCookies.get).mockReturnValue({
        name: "LANGUAGE",
        value: "tr",
      });
      const locale = await getUserLocale();
      expect(locale).toBe("tr");
    });
  });

  describe("setUserLocale", () => {
    it("sets the language cookie", async () => {
      await setUserLocale("fr");
      expect(mockCookies.set).toHaveBeenCalledWith("LANGUAGE", "fr");
    });
  });
});
