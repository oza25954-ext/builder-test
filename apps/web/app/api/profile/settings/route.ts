import { NextRequest, NextResponse } from "next/server";

import { getSettings, updateSettings } from "@pegasus/domain-profile";

/**
 * GET /api/profile/settings
 * Returns current user profile settings
 */
export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json(settings, { status: 200 });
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
    const updatedSettings = await updateSettings(body);
    return NextResponse.json(updatedSettings, { status: 200 });
  } catch (error) {
    console.error("Error updating profile settings:", error);
    return NextResponse.json(
      { error: "Failed to update profile settings" },
      { status: 500 },
    );
  }
}
