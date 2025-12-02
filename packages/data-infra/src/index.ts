/**
 * @pegasus/data-infra - Central Data Infrastructure
 *
 * RTK Query baseApi and Redux store setup.
 * All domains inject endpoints into baseApi.
 */

// API
export { baseApi } from "./api/baseApi";
export { CACHE_TAGS, CACHE_TAG_TYPES, type CacheTag } from "./api/tags";

// Store
export {
  makeStore,
  type AppStore,
  type RootState,
  type AppDispatch,
} from "./store/store";
export { useAppDispatch, useAppSelector, useAppStore } from "./store/hooks";
export { StoreProvider } from "./store/provider";

// Slices
export { authSlice, setCredentials, logout } from "./slices/authSlice";
export {
  uiSlice,
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setCurrency,
  setLanguage,
  setGlobalLoading,
  showNotification,
  hideNotification,
} from "./slices/uiSlice";

// Selectors
export {
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthToken,
} from "./slices/authSlice";
export {
  selectSidebarOpen,
  selectTheme,
  selectCurrency,
  selectLanguage,
  selectGlobalLoading,
  selectNotification,
} from "./slices/uiSlice";

// Utils
export { logger } from "./utils/logger";
export { validateEnv, getEnvConfig, getEnvVar } from "./utils/env";
