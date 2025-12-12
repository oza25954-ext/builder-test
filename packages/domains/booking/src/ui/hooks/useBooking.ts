/**
 * useBooking Hook - RTK Query Wrapper
 */

import { useGetBookingsQuery } from "../../api/bookingApi";

export const useBooking = () => {
  const { data, isLoading, error, refetch } = useGetBookingsQuery(undefined);

  return {
    bookings: data ?? [],
    loading: isLoading,
    error: error ? "Rezervasyonlar yüklenirken hata oluştu" : null,
    refetch,
  };
};
