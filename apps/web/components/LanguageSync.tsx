import { useEffect } from "react";

import { type Locale, locales } from "@pegasus/i18n";

import { useLocaleSync } from "../hooks/useLocaleSync";

/**
 * Background component that ensures the language is synced when the app loads
 * or when changes occur in localStorage from legacy parts of the app.
 */
export const LanguageSync = () => {
  const { currentLocale, setLocale, updateSyncState } = useLocaleSync();

  useEffect(() => {
    const syncLanguage = () => {
      if (globalThis.window === undefined) return;

      const localizationStr = localStorage.getItem("LOCALIZATION");
      let legacyLang = null;

      try {
        if (localizationStr) {
          const localization = JSON.parse(localizationStr);
          legacyLang = localization?.value?.Language;
        }
      } catch (error) {
        console.error("Failed to parse LOCALIZATION from localStorage", error);
      }

      // If the legacy language is valid and different, sync back to Next.js
      if (
        legacyLang &&
        legacyLang !== currentLocale &&
        locales.includes(legacyLang as Locale)
      ) {
        setLocale(legacyLang as Locale);
      } else if (!legacyLang) {
        // Initialize legacy storage if empty
        updateSyncState(currentLocale);
      }
    };

    syncLanguage();

    globalThis.addEventListener("storage", syncLanguage);
    return () => globalThis.removeEventListener("storage", syncLanguage);
  }, [currentLocale, setLocale, updateSyncState]);

  return null;
};
