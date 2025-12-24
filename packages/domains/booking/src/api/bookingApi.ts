import { baseApi, CACHE_TAGS } from "@pegasus/services";

import type { Booking, BookingDetail } from "../models/Booking";

/**
 * Booking API - RTK Query Endpoints
 *
 * Domain-specific endpoints injected into baseApi.
 * Features:
 * - Automatic caching
 * - Optimistic updates
 * - Cross-domain invalidation
 */

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST /api/bookings/:id/cancel
    cancelBooking: builder.mutation<void, string>({
      // Invalidate affected caches
      invalidatesTags: (result, error, id) => [
        { id, type: CACHE_TAGS.BOOKING },
        { id, type: CACHE_TAGS.BOOKING_DETAIL },
        { id: "LIST", type: CACHE_TAGS.BOOKING_LIST },
        // Cross-domain: invalidate profile (loyalty points may change)
        { id: "CURRENT", type: CACHE_TAGS.PROFILE },
      ],

      // Optimistic update
      onQueryStarted: async (id, { dispatch, queryFulfilled }) => {
        const patchResult = dispatch(
          bookingApi.util.updateQueryData("getBookings", undefined, (draft) => {
            const booking = draft.find((b) => b.id === id);
            if (booking) {
              booking.status = "cancelled";
            }
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },

      query: (id) => ({
        method: "POST",
        url: `/bookings/${id}/cancel`,
      }),
    }),

    // POST /api/bookings
    createBooking: builder.mutation<Booking, Partial<Booking>>({
      invalidatesTags: [
        { id: "LIST", type: CACHE_TAGS.BOOKING_LIST },
        // Cross-domain: profile may update
        { id: "CURRENT", type: CACHE_TAGS.PROFILE },
      ],

      query: (booking) => ({
        body: booking,
        method: "POST",
        url: "/bookings",
      }),
    }),

    // GET /api/bookings/:id
    getBookingById: builder.query<BookingDetail, string>({
      providesTags: (result, error, id) => [
        { id, type: CACHE_TAGS.BOOKING_DETAIL },
        { id, type: CACHE_TAGS.BOOKING },
      ],

      query: (id) => `/bookings/${id}`,
    }),

    // GET /api/bookings
    getBookings: builder.query<Booking[], void>({
      // Cache tagging for invalidation
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                id,
                type: CACHE_TAGS.BOOKING,
              })),
              { id: "LIST", type: CACHE_TAGS.BOOKING_LIST },
            ]
          : [{ id: "LIST", type: CACHE_TAGS.BOOKING_LIST }],

      query: () => "/bookings",
    }),

    // PUT /api/bookings/:id
    updateBooking: builder.mutation<
      Booking,
      { data: Partial<Booking>; id: string }
    >({
      invalidatesTags: (result, error, { id }) => [
        { id, type: CACHE_TAGS.BOOKING },
        { id, type: CACHE_TAGS.BOOKING_DETAIL },
        { id: "LIST", type: CACHE_TAGS.BOOKING_LIST },
      ],

      query: ({ data, id }) => ({
        body: data,
        method: "PUT",
        url: `/bookings/${id}`,
      }),
    }),
  }),
});

// Auto-generated hooks
export const {
  useCancelBookingMutation,
  useCreateBookingMutation,
  useGetBookingByIdQuery,
  useGetBookingsQuery,
  useLazyGetBookingByIdQuery,
  useLazyGetBookingsQuery,
  useUpdateBookingMutation,
} = bookingApi;
