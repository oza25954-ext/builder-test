/**
 * @pegasus/data-access - RTK Query Server State Management
 *
 * Standalone RTK Query baseApi for server state management.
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

// Utils
export { logger } from "./utils/logger";
export { validateEnv, getEnvConfig, getEnvVar } from "./utils/env";
