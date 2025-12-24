import { useLocale } from "next-intl";
import { useCallback } from "react";

import { type Locale } from "@pegasus/i18n";

import { useRouter } from "../i18n/routing";

/**
 * Custom hook to manage locale synchronization across Next.js and legacy apps.
 * Handles localStorage (LOCALIZATION key) and NEXT_LOCALE cookie.
 */
export const useLocaleSync = () => {
  const currentLocale = useLocale() as Locale;
  const router = useRouter();

  const updateSyncState = useCallback((newLocale: Locale) => {
    if (globalThis.window === undefined) return;

    // Sync with LOCALIZATION object used by legacy app
    try {
      const localizationStr = localStorage.getItem("LOCALIZATION");
      const localization = localizationStr
        ? JSON.parse(localizationStr)
        : { value: {} };

      if (!localization.value) localization.value = {};
      localization.value.Language = newLocale;

      localStorage.setItem("LOCALIZATION", JSON.stringify(localization));
    } catch (error) {
      console.error("Failed to update LOCALIZATION in localStorage", error);
      localStorage.setItem(
        "LOCALIZATION",
        JSON.stringify({ value: { Language: newLocale } }),
      );
    }

    // Sync with NEXT_LOCALE cookie for next-intl middleware
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
  }, []);

  const setLocale = useCallback(
    (newLocale: Locale) => {
      updateSyncState(newLocale);
      // Trigger a refresh to allow middleware to pick up the new cookie
      router.refresh();
    },
    [updateSyncState, router],
  );

  return {
    currentLocale,
    setLocale,
    updateSyncState,
  };
};
