/**
 * Profile API Handlers
 *
 * Server-side handlers for Next.js API routes.
 * Contains business logic separated from Next.js route handlers.
 */

import { type UserProfile } from "@pegasus/domain-profile";

/**
 * Mock profile data
 * TODO: Replace with real database/API calls
 */
const mockProfile: UserProfile = {
  avatar: "https://i.pravatar.cc/150?img=12",
  dateOfBirth: "1990-01-15",
  email: "ahmet.yilmaz@example.com",
  firstName: "Ahmet",
  id: "1",
  lastName: "Yılmaz",
  nationality: "TR",
  phone: "+90 555 123 4567",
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
