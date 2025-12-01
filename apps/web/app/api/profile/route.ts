import { NextRequest, NextResponse } from "next/server";

import type { UserProfile } from "@pegasus/domain-profile";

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
 * GET /api/profile
 * Returns current user profile
 */
export async function GET() {
  try {
    // TODO: Add authentication check
    // TODO: Fetch from database using user ID from session/token

    return NextResponse.json(mockProfile, { status: 200 });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 },
    );
  }
}

/**
 * PUT /api/profile
 * Updates current user profile
 */
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Add authentication check
    // TODO: Validate profile data
    // TODO: Update in database

    const updatedProfile: UserProfile = {
      ...mockProfile,
      ...body,
      id: mockProfile.id, // Ensure ID doesn't change
    };

    // Update mock data
    Object.assign(mockProfile, updatedProfile);

    return NextResponse.json(updatedProfile, { status: 200 });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 },
    );
  }
}
