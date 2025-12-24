import { createSelector } from "@reduxjs/toolkit";

import { bookingsSelectors, type BookingState } from "./bookingSlice";

// Root state type is unknown in domain; keep selectors functional with any RootState
export interface RootStateLike {
  booking: BookingState;
}

const selectBookingState = (state: RootStateLike) => state.booking;

export const selectSelectedBookingId = createSelector(
  selectBookingState,
  (bookingState) => bookingState.ui.selectedBookingId,
);

export const selectStatusFilter = createSelector(
  selectBookingState,
  (bookingState) => bookingState.ui.statusFilter,
);

// Adapter-powered selectors
export const selectAllBookings = (state: RootStateLike) =>
  bookingsSelectors.selectAll(state);

export const selectFilteredBookings = createSelector(
  selectAllBookings,
  selectStatusFilter,
  (bookings, statusFilter) =>
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter),
);

export const selectSelectedBooking = createSelector(
  selectAllBookings,
  selectSelectedBookingId,
  (bookings, id) => bookings.find((b) => b.id === id) ?? null,
);
