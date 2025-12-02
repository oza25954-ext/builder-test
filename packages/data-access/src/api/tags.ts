/**
 * RTK Query Cache Tags
 *
 * Centralized cache tag definitions for cross-domain invalidation.
 * All domains use these tags for consistent cache management.
 */

export const CACHE_TAGS = {
  // Booking Domain
  BOOKING: "Booking",
  BOOKING_LIST: "BookingList",
  BOOKING_DETAIL: "BookingDetail",

  // Profile Domain
  PROFILE: "Profile",
  PROFILE_SETTINGS: "ProfileSettings",

  // User Domain (future)
  USER: "User",
  USER_PREFERENCES: "UserPreferences",

  // Flight Domain (future)
  FLIGHT: "Flight",
  FLIGHT_SEARCH: "FlightSearch",

  // Passenger Domain (future)
  PASSENGER: "Passenger",
  FREQUENT_FLYER: "FrequentFlyer",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

// Tag types array for baseApi
export const CACHE_TAG_TYPES = Object.values(CACHE_TAGS);
