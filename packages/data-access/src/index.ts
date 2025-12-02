/**
 * @pegasus/data-access - RTK Query Server State Management
 *
 * Standalone RTK Query baseApi for server state management.
 * All domains inject endpoints into baseApi and use RTK Query hooks directly.
 */

// API
export { baseApi } from "./api/baseApi";
export { CACHE_TAGS, CACHE_TAG_TYPES, type CacheTag } from "./api/tags";

// Store Provider (required for RTK Query)
export { StoreProvider } from "./store/provider";
