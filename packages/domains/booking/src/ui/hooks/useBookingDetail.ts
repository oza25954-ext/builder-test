"use client";

import { useGetBookingByIdQuery } from "../../api/bookingApi";

/**
 * useBookingDetail Hook - RTK Query Wrapper
 */

export const useBookingDetail = (id: string) => {
  const { data, isLoading, error } = useGetBookingByIdQuery(id, {
    skip: !id, // Skip if no ID provided
  });

  return {
    booking: data ?? null,
    loading: isLoading,
    error: error ? "Rezervasyon detayı yüklenirken hata oluştu" : null,
  };
};
