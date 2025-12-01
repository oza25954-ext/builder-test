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
 * GET /api/bookings
 * Returns list of bookings
 */
export async function GET() {
  try {
    // TODO: Add authentication check
    // TODO: Fetch from database
    // TODO: Filter by user ID

    return NextResponse.json(mockBookings, { status: 200 });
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

    // TODO: Validate booking data
    // TODO: Create booking in database
    // TODO: Add authentication check

    const newBooking: Booking = {
      id: String(mockBookings.length + 1),
      flightNumber: body.flightNumber || "PC0000",
      origin: body.origin || "",
      destination: body.destination || "",
      date: body.date || new Date().toISOString().split("T")[0],
      status: "pending",
      passengerName: body.passengerName,
      seatNumber: body.seatNumber,
    };

    mockBookings.push(newBooking);

    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 },
    );
  }
}
