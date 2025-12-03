/**
 * @pegasus/state - Zustand Client State Management
 *
 * Client state management using Zustand.
 * Includes auth state and UI state stores.
 */

// Auth Store
export {
  useAuthStore,
  useIsAuthenticated,
  useCurrentUser,
  useAuthToken,
  type User,
} from "./stores/authStore";

// UI Store
export {
  useUIStore,
  useSidebarOpen,
  useTheme,
  useCurrency,
  useLanguage,
  useGlobalLoading,
  useNotification,
  type Theme,
  type Currency,
  type Language,
  type Notification,
} from "./stores/uiStore";

// Storage utilities
export {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from "./utils/storage";
