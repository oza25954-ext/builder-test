import { useGetBookingByIdQuery } from "../../api/bookingApi";

/**
 * useBookingDetail Hook - RTK Query Wrapper
 */

export const useBookingDetail = (id: string) => {
  const { data, error, isLoading } = useGetBookingByIdQuery(id, {
    skip: !id, // Skip if no ID provided
  });

  return {
    booking: data ?? null,
    error: error ? "Rezervasyon detayı yüklenirken hata oluştu" : null,
    loading: isLoading,
  };
};
