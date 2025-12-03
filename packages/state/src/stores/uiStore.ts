import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { setStorageItem } from "../utils/storage";

/**
 * UI State Store
 *
 * Manages UI preferences and state using Zustand.
 * Persists theme, language, currency to localStorage.
 * Includes DevTools support for debugging.
 */

export type Theme = "light" | "dark";
export type Currency = "TRY" | "EUR" | "USD" | "GBP";
export type Language = "tr" | "en";

export interface Notification {
  message: string;
  severity: "success" | "error" | "warning" | "info";
}

interface UIState {
  // Sidebar
  sidebarOpen: boolean;

  // Theme
  theme: Theme;

  // User preferences
  selectedCurrency: Currency;
  selectedLanguage: Language;

  // Global loading
  globalLoading: boolean;

  // Notification
  notification: Notification | null;

  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: Theme) => void;
  setCurrency: (currency: Currency) => void;
  setLanguage: (language: Language) => void;
  setGlobalLoading: (loading: boolean) => void;
  showNotification: (notification: Notification) => void;
  hideNotification: () => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: false,
        theme: "light",
        selectedCurrency: "TRY",
        selectedLanguage: "tr",
        globalLoading: false,
        notification: null,

        toggleSidebar: () =>
          set(
            (state) => ({ sidebarOpen: !state.sidebarOpen }),
            false,
            "toggleSidebar",
          ),
        setSidebarOpen: (open) =>
          set({ sidebarOpen: open }, false, "setSidebarOpen"),
        setTheme: (theme) => set({ theme }, false, "setTheme"),
        setCurrency: (currency) =>
          set({ selectedCurrency: currency }, false, "setCurrency"),
        setLanguage: (language) => {
          set({ selectedLanguage: language }, false, "setLanguage");
          // Also set language in localStorage for data-access compatibility
          setStorageItem("pegasus_language", language);
        },
        setGlobalLoading: (loading) =>
          set({ globalLoading: loading }, false, "setGlobalLoading"),
        showNotification: (notification) =>
          set({ notification }, false, "showNotification"),
        hideNotification: () =>
          set({ notification: null }, false, "hideNotification"),
      }),
      {
        name: "pegasus-ui-storage",
        partialize: (state) => ({
          theme: state.theme,
          selectedCurrency: state.selectedCurrency,
          selectedLanguage: state.selectedLanguage,
        }),
      },
    ),
    {
      name: "UIStore",
      enabled: process.env.NODE_ENV === "development",
    },
  ),
);

// Selectors (for convenience)
export const useSidebarOpen = () => useUIStore((state) => state.sidebarOpen);
export const useTheme = () => useUIStore((state) => state.theme);
export const useCurrency = () => useUIStore((state) => state.selectedCurrency);
export const useLanguage = () => useUIStore((state) => state.selectedLanguage);
export const useGlobalLoading = () =>
  useUIStore((state) => state.globalLoading);
export const useNotification = () => useUIStore((state) => state.notification);
