"use client";

import { useGetBookingsQuery } from "../../api/bookingApi";

/**
 * useBooking Hook - RTK Query Wrapper
 */

export const useBooking = () => {
  const { data, isLoading, error, refetch } = useGetBookingsQuery();

  return {
    bookings: data ?? [],
    loading: isLoading,
    error: error ? "Rezervasyonlar yüklenirken hata oluştu" : null,
    refetch,
  };
};
