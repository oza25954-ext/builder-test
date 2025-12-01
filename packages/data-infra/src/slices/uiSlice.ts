import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * UI Slice - Global UI State
 *
 * Shared UI state across all domains.
 * Includes theme, language, currency preferences.
 */

type Theme = "light" | "dark";
type Currency = "TRY" | "EUR" | "USD" | "GBP";
type Language = "tr" | "en";

interface UIState {
  // Sidebar
  sidebarOpen: boolean;

  // Theme
  theme: Theme;

  // User preferences (shared across domains)
  selectedCurrency: Currency;
  selectedLanguage: Language;

  // Global loading
  globalLoading: boolean;

  // Notification
  notification: {
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null;
}

const initialState: UIState = {
  sidebarOpen: false,
  theme: "light",
  selectedCurrency: "TRY",
  selectedLanguage: "tr",
  globalLoading: false,
  notification: null,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    // Theme
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;

      if (typeof window !== "undefined") {
        localStorage.setItem("pegasus_theme", action.payload);
      }
    },

    // Currency (used by booking and profile domains)
    setCurrency: (state, action: PayloadAction<Currency>) => {
      state.selectedCurrency = action.payload;

      if (typeof window !== "undefined") {
        localStorage.setItem("pegasus_currency", action.payload);
      }
    },

    // Language
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.selectedLanguage = action.payload;

      if (typeof window !== "undefined") {
        localStorage.setItem("pegasus_language", action.payload);
      }
    },

    // Global loading
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },

    // Notification
    showNotification: (
      state,
      action: PayloadAction<Omit<NonNullable<UIState["notification"]>, "open">>,
    ) => {
      state.notification = {
        ...action.payload,
        open: true,
      };
    },
    hideNotification: (state) => {
      state.notification = null;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setCurrency,
  setLanguage,
  setGlobalLoading,
  showNotification,
  hideNotification,
} = uiSlice.actions;

// Selectors
export const selectSidebarOpen = (state: { ui: UIState }) =>
  state.ui.sidebarOpen;
export const selectTheme = (state: { ui: UIState }) => state.ui.theme;
export const selectCurrency = (state: { ui: UIState }) =>
  state.ui.selectedCurrency;
export const selectLanguage = (state: { ui: UIState }) =>
  state.ui.selectedLanguage;
export const selectGlobalLoading = (state: { ui: UIState }) =>
  state.ui.globalLoading;
export const selectNotification = (state: { ui: UIState }) =>
  state.ui.notification;
