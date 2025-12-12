import { NextRequest, NextResponse } from "next/server";

import { cancelBooking } from "@pegasus/domain-booking";

/**
 * POST /api/bookings/:id/cancel
 * Cancels a booking
 */
export const POST = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;
    const success = await cancelBooking(id);

    if (!success) {
      return NextResponse.json(
        { error: "Booking not found or already cancelled" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Booking cancelled successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error cancelling booking:", error);
    return NextResponse.json(
      { error: "Failed to cancel booking" },
      { status: 500 },
    );
  }
};
