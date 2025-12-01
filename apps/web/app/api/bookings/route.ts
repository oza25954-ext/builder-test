import { NextRequest, NextResponse } from "next/server";

import { getBookings, createBooking } from "@pegasus/domain-booking";

/**
 * GET /api/bookings
 * Returns list of bookings
 */
export async function GET() {
  try {
    const bookings = await getBookings();
    return NextResponse.json(bookings, { status: 200 });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/bookings
 * Creates a new booking
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newBooking = await createBooking(body);
    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 },
    );
  }
}
