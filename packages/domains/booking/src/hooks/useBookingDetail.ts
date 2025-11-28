"use client";

import { useState, useEffect } from "react";
import type { BookingDetail } from "../types/booking.types";

export const useBookingDetail = (id: string) => {
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookingDetail = async () => {
      try {
        setLoading(true);
        // Simüle edilmiş API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        const mockBooking: BookingDetail = {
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
        
        setBooking(mockBooking);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBookingDetail();
    }
  }, [id]);

  return {
    booking,
    loading,
    error,
  };
};

