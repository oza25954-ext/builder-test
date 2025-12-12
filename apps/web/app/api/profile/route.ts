import { NextRequest, NextResponse } from "next/server";

import { getProfile, updateProfile } from "@pegasus/domain-profile";

/**
 * GET /api/profile
 * Returns current user profile
 */
export const GET = async () => {
  try {
    const profile = await getProfile();
    return NextResponse.json(profile, { status: 200 });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 },
    );
  }
};

/**
 * PUT /api/profile
 * Updates current user profile
 */
export const PUT = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const updatedProfile = await updateProfile(body);
    return NextResponse.json(updatedProfile, { status: 200 });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 },
    );
  }
};
