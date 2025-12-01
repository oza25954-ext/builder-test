import { NextRequest, NextResponse } from "next/server";

import type { Booking } from "@pegasus/domain-booking";

/**
 * Mock booking data
 * TODO: Replace with real database/API calls
 */
const mockBookings: Booking[] = [
  {
    id: "1",
    flightNumber: "PC1234",
    origin: "IST",
    destination: "AMS",
    date: "2025-02-15",
    status: "confirmed",
    passengerName: "Ahmet Yılmaz",
    seatNumber: "12A",
  },
  {
    id: "2",
    flightNumber: "PC5678",
    origin: "AMS",
    destination: "IST",
    date: "2025-02-20",
    status: "pending",
    passengerName: "Ahmet Yılmaz",
    seatNumber: "15B",
  },
  {
    id: "3",
    flightNumber: "PC9012",
    origin: "IST",
    destination: "LHR",
    date: "2025-03-01",
    status: "confirmed",
    passengerName: "Ahmet Yılmaz",
    seatNumber: "8C",
  },
];

/**
 * POST /api/bookings/:id/cancel
 * Cancels a booking
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    // TODO: Add authentication check
    // TODO: Update in database
    // TODO: Check cancellation policy

    const bookingIndex = mockBookings.findIndex((b) => b.id === id);

    if (bookingIndex === -1) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const booking = mockBookings[bookingIndex];

    if (booking?.status === "cancelled") {
      return NextResponse.json(
        { error: "Booking is already cancelled" },
        { status: 400 },
      );
    }

    // Update booking status
    booking!.status = "cancelled";
    mockBookings[bookingIndex] = booking!;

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
}
