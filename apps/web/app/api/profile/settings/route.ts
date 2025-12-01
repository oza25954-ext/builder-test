import { NextRequest, NextResponse } from "next/server";

import type { ProfileSettings } from "@pegasus/domain-profile";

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
 * GET /api/profile/settings
 * Returns current user profile settings
 */
export async function GET() {
  try {
    // TODO: Add authentication check
    // TODO: Fetch from database using user ID from session/token

    return NextResponse.json(mockSettings, { status: 200 });
  } catch (error) {
    console.error("Error fetching profile settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile settings" },
      { status: 500 },
    );
  }
}

/**
 * PUT /api/profile/settings
 * Updates current user profile settings
 */
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Add authentication check
    // TODO: Validate settings data
    // TODO: Update in database

    const updatedSettings: ProfileSettings = {
      ...mockSettings,
      ...body,
      // Deep merge for nested objects
      notifications: {
        ...mockSettings.notifications,
        ...(body.notifications || {}),
      },
      preferences: {
        ...mockSettings.preferences,
        ...(body.preferences || {}),
      },
    };

    // Update mock data
    Object.assign(mockSettings, updatedSettings);

    return NextResponse.json(updatedSettings, { status: 200 });
  } catch (error) {
    console.error("Error updating profile settings:", error);
    return NextResponse.json(
      { error: "Failed to update profile settings" },
      { status: 500 },
    );
  }
}
