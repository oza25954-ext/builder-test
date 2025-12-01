import { NextRequest, NextResponse } from "next/server";

import type { BookingDetail } from "@pegasus/domain-booking";

/**
 * Mock booking data
 * TODO: Replace with real database/API calls
 */
const mockBookings: BookingDetail[] = [
  {
    id: "1",
    flightNumber: "PC1234",
    origin: "IST",
    destination: "AMS",
    date: "2025-02-15",
    status: "confirmed",
    passengerName: "Ahmet Yılmaz",
    seatNumber: "12A",
    departureTime: "10:00",
    arrivalTime: "13:30",
    duration: "3h 30m",
    price: 450,
    currency: "EUR",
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
    departureTime: "14:00",
    arrivalTime: "18:30",
    duration: "4h 30m",
    price: 380,
    currency: "EUR",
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
    departureTime: "09:00",
    arrivalTime: "11:30",
    duration: "2h 30m",
    price: 520,
    currency: "EUR",
  },
];

/**
 * GET /api/bookings/:id
 * Returns booking details by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    // TODO: Add authentication check
    // TODO: Fetch from database

    const booking = mockBookings.find((b) => b.id === id);

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(booking, { status: 200 });
  } catch (error) {
    console.error("Error fetching booking:", error);
    return NextResponse.json(
      { error: "Failed to fetch booking" },
      { status: 500 },
    );
  }
}

/**
 * PUT /api/bookings/:id
 * Updates a booking
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // TODO: Add authentication check
    // TODO: Update in database
    // TODO: Validate update data

    const bookingIndex = mockBookings.findIndex((b) => b.id === id);

    if (bookingIndex === -1) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const updatedBooking: BookingDetail = {
      ...mockBookings[bookingIndex],
      ...body,
      id, // Ensure ID doesn't change
    };

    mockBookings[bookingIndex] = updatedBooking;

    return NextResponse.json(updatedBooking, { status: 200 });
  } catch (error) {
    console.error("Error updating booking:", error);
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 },
    );
  }
}
