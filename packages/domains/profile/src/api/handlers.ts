import type { UserProfile, ProfileSettings } from "../models/UserProfile";

/**
 * Profile API Handlers
 *
 * Server-side handlers for Next.js API routes.
 * Contains business logic separated from Next.js route handlers.
 */

/**
 * Mock profile data
 * TODO: Replace with real database/API calls
 */
const mockProfile: UserProfile = {
  id: "1",
  firstName: "Ahmet",
  lastName: "Yılmaz",
  email: "ahmet.yilmaz@example.com",
  phone: "+90 555 123 4567",
  dateOfBirth: "1990-01-15",
  nationality: "TR",
  avatar: "https://i.pravatar.cc/150?img=12",
};

/**
 * Mock profile settings data
 * TODO: Replace with real database/API calls
 */
const mockSettings: ProfileSettings = {
  language: "tr",
  currency: "TRY",
  notifications: {
    email: true,
    sms: false,
    push: true,
  },
  preferences: {
    seatPreference: "window",
    mealPreference: "vegetarian",
  },
};

/**
 * Get current user profile
 */
export async function getProfile(): Promise<UserProfile> {
  // TODO: Add authentication check
  // TODO: Fetch from database using user ID from session/token

  return mockProfile;
}

/**
 * Update current user profile
 */
export async function updateProfile(
  profile: Partial<UserProfile>,
): Promise<UserProfile> {
  // TODO: Add authentication check
  // TODO: Validate profile data
  // TODO: Update in database

  const updatedProfile: UserProfile = {
    ...mockProfile,
    ...profile,
    id: mockProfile.id, // Ensure ID doesn't change
  };

  // Update mock data
  Object.assign(mockProfile, updatedProfile);

  return updatedProfile;
}

/**
 * Get current user profile settings
 */
export async function getSettings(): Promise<ProfileSettings> {
  // TODO: Add authentication check
  // TODO: Fetch from database using user ID from session/token

  return mockSettings;
}

/**
 * Update current user profile settings
 */
export async function updateSettings(
  settings: Partial<ProfileSettings>,
): Promise<ProfileSettings> {
  // TODO: Add authentication check
  // TODO: Validate settings data
  // TODO: Update in database

  const updatedSettings: ProfileSettings = {
    ...mockSettings,
    ...settings,
    // Deep merge for nested objects
    notifications: {
      ...mockSettings.notifications,
      ...(settings.notifications || {}),
    },
    preferences: {
      ...mockSettings.preferences,
      ...(settings.preferences || {}),
    },
  };

  // Update mock data
  Object.assign(mockSettings, updatedSettings);

  return updatedSettings;
}
