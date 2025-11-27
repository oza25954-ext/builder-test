import type { Booking, BookingDetail } from "../types/booking.types";

// API service functions - gerçek uygulamada fetch/axios kullanılacak

export const bookingApi = {
  async getBookings(): Promise<Booking[]> {
    // Mock implementation
    return [
      {
        id: "1",
        flightNumber: "PC1234",
        origin: "IST",
        destination: "AMS",
        date: "2025-01-15",
        status: "confirmed",
      },
      {
        id: "2",
        flightNumber: "PC5678",
        origin: "AMS",
        destination: "IST",
        date: "2025-01-20",
        status: "pending",
      },
    ];
  },

  async getBookingById(id: string): Promise<BookingDetail> {
    // Mock implementation
    return {
      id,
      flightNumber: "PC1234",
      origin: "IST",
      destination: "AMS",
      date: "2025-01-15",
      status: "confirmed",
      departureTime: "10:00",
      arrivalTime: "13:30",
      duration: "3h 30m",
      price: 299.99,
      currency: "EUR",
    };
  },

  async cancelBooking(id: string): Promise<void> {
    // Mock implementation
    console.log(`Cancelling booking ${id}`);
  },
};

