/**
 * useBooking Hook - RTK Query Wrapper
 */

import { useGetBookingsQuery } from "../../api/bookingApi";

export const useBooking = () => {
  const { data, error, isLoading, refetch } = useGetBookingsQuery();

  return {
    bookings: data ?? [],
    error: error ? "Rezervasyonlar yüklenirken hata oluştu" : null,
    loading: isLoading,
    refetch,
  };
};
