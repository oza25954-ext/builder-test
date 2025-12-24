/**
 * RTK Query Cache Tags
 *
 * Centralized cache tag definitions for cross-domain invalidation.
 * All domains use these tags for consistent cache management.
 */

export const CACHE_TAGS = {
  // Booking Domain
  BOOKING: "Booking",
  BOOKING_DETAIL: "BookingDetail",
  BOOKING_LIST: "BookingList",

  // Flight Domain (future)
  FLIGHT: "Flight",

  FLIGHT_SEARCH: "FlightSearch",
  FREQUENT_FLYER: "FrequentFlyer",

  // Passenger Domain (future)
  PASSENGER: "Passenger",
  // Profile Domain
  PROFILE: "Profile",

  // User Domain (future)
  USER: "User",
  USER_PREFERENCES: "UserPreferences",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

// Tag types array for baseApi
export const CACHE_TAG_TYPES = Object.values(CACHE_TAGS);
