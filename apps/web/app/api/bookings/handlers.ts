import type { Booking, BookingDetail } from "@pegasus/domain-booking";

/**
 * Booking API Handlers
 *
 * Server-side handlers for Next.js API routes.
 * Contains business logic separated from Next.js route handlers.
 */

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

const mockBookingDetails: BookingDetail[] = [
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
 * Get all bookings
 */
export const getBookings = async (): Promise<Booking[]> => {
  // TODO: Add authentication check
  // TODO: Fetch from database
  // TODO: Filter by user ID

  return mockBookings;
};

/**
 * Get booking by ID
 */
export const getBookingById = async (
  id: string,
): Promise<BookingDetail | null> => {
  // TODO: Add authentication check
  // TODO: Fetch from database

  return mockBookingDetails.find((b) => b.id === id) ?? null;
};

/**
 * Create a new booking
 */
export const createBooking = async (
  booking: Partial<Booking>,
): Promise<Booking> => {
  // TODO: Validate booking data
  // TODO: Create booking in database
  // TODO: Add authentication check

  const newBooking: Booking = {
    id: String(mockBookings.length + 1),
    flightNumber: booking.flightNumber ?? "PC0000",
    origin: booking.origin ?? "",
    destination: booking.destination ?? "",
    date: booking.date ?? (new Date().toISOString().split("T")[0] as string),
    status: "pending",
    ...(booking.passengerName ? { passengerName: booking.passengerName } : {}),
    ...(booking.seatNumber ? { seatNumber: booking.seatNumber } : {}),
  };

  mockBookings.push(newBooking);

  return newBooking;
};

/**
 * Update a booking
 */
export const updateBooking = async (
  id: string,
  data: Partial<Booking>,
): Promise<BookingDetail | null> => {
  // TODO: Add authentication check
  // TODO: Update in database
  // TODO: Validate update data

  const bookingIndex = mockBookingDetails.findIndex((b) => b.id === id);

  if (bookingIndex === -1) {
    return null;
  }

  const existingBooking = mockBookingDetails[bookingIndex];
  // Merge only defined fields from data, keeping existing values for undefined ones
  const updatedBooking: BookingDetail = {
    ...existingBooking,
    ...(data.flightNumber !== undefined && { flightNumber: data.flightNumber }),
    ...(data.origin !== undefined && { origin: data.origin }),
    ...(data.destination !== undefined && { destination: data.destination }),
    ...(data.date !== undefined && { date: data.date }),
    ...(data.status !== undefined && { status: data.status }),
    ...(data.passengerName !== undefined && {
      passengerName: data.passengerName,
    }),
    ...(data.seatNumber !== undefined && { seatNumber: data.seatNumber }),
    id, // Ensure ID doesn't change
  } as BookingDetail; // Type assertion safe because existingBooking has all required fields

  mockBookingDetails[bookingIndex] = updatedBooking;

  return updatedBooking;
};

/**
 * Cancel a booking
 */
export const cancelBooking = async (id: string): Promise<boolean> => {
  // TODO: Add authentication check
  // TODO: Update in database
  // TODO: Check cancellation policy

  const bookingIndex = mockBookings.findIndex((b) => b.id === id);

  if (bookingIndex === -1) {
    return false;
  }

  const booking = mockBookings[bookingIndex];

  if (!booking) {
    return false;
  }

  if (booking.status === "cancelled") {
    return false;
  }

  // Update booking status
  booking.status = "cancelled";
  mockBookings[bookingIndex] = booking;

  return true;
};
