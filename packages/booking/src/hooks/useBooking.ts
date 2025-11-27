"use client";

import { useState, useEffect } from "react";
import type { Booking } from "../types/booking.types";

export const useBooking = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Mock data - gerçek uygulamada API call yapılacak
    const fetchBookings = async () => {
      try {
        setLoading(true);
        // Simüle edilmiş API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        const mockBookings: Booking[] = [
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
        
        setBookings(mockBookings);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return {
    bookings,
    loading,
    error,
    refetch: () => {
      // Refetch logic
    },
  };
};

