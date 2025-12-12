import { baseApi, CACHE_TAGS } from "@pegasus/data-access";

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
    // GET /api/bookings
    getBookings: builder.query<Booking[], void>({
      query: () => "/bookings",

      // Cache tagging for invalidation
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: CACHE_TAGS.BOOKING,
                id,
              })),
              { type: CACHE_TAGS.BOOKING_LIST, id: "LIST" },
            ]
          : [{ type: CACHE_TAGS.BOOKING_LIST, id: "LIST" }],
    }),

    // GET /api/bookings/:id
    getBookingById: builder.query<BookingDetail, string>({
      query: (id) => `/bookings/${id}`,

      providesTags: (result, error, id) => [
        { type: CACHE_TAGS.BOOKING_DETAIL, id },
        { type: CACHE_TAGS.BOOKING, id },
      ],
    }),

    // POST /api/bookings/:id/cancel
    cancelBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: "POST",
      }),

      // Invalidate affected caches
      invalidatesTags: (result, error, id) => [
        { type: CACHE_TAGS.BOOKING, id },
        { type: CACHE_TAGS.BOOKING_DETAIL, id },
        { type: CACHE_TAGS.BOOKING_LIST, id: "LIST" },
        // Cross-domain: invalidate profile (loyalty points may change)
        { type: CACHE_TAGS.PROFILE, id: "CURRENT" },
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
    }),

    // POST /api/bookings
    createBooking: builder.mutation<Booking, Partial<Booking>>({
      query: (booking) => ({
        url: "/bookings",
        method: "POST",
        body: booking,
      }),

      invalidatesTags: [
        { type: CACHE_TAGS.BOOKING_LIST, id: "LIST" },
        // Cross-domain: profile may update
        { type: CACHE_TAGS.PROFILE, id: "CURRENT" },
      ],
    }),

    // PUT /api/bookings/:id
    updateBooking: builder.mutation<
      Booking,
      { id: string; data: Partial<Booking> }
    >({
      query: ({ id, data }) => ({
        url: `/bookings/${id}`,
        method: "PUT",
        body: data,
      }),

      invalidatesTags: (result, error, { id }) => [
        { type: CACHE_TAGS.BOOKING, id },
        { type: CACHE_TAGS.BOOKING_DETAIL, id },
        { type: CACHE_TAGS.BOOKING_LIST, id: "LIST" },
      ],
    }),
  }),
});

// Auto-generated hooks
export const {
  useGetBookingsQuery,
  useGetBookingByIdQuery,
  useCancelBookingMutation,
  useCreateBookingMutation,
  useUpdateBookingMutation,
  useLazyGetBookingsQuery,
  useLazyGetBookingByIdQuery,
} = bookingApi;
