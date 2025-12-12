import type { UserProfile } from "../models/UserProfile";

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
 * Get current user profile
 */
export const getProfile = async (): Promise<UserProfile> => {
  // TODO: Add authentication check
  // TODO: Fetch from database using user ID from session/token

  return mockProfile;
};

/**
 * Update current user profile
 */
export const updateProfile = async (
  profile: Partial<UserProfile>,
): Promise<UserProfile> => {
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
};
