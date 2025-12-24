import {
  createEntityAdapter,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { Booking, BookingStatus } from "../models/Booking";

import { bookingApi } from "../api/bookingApi";

export interface BookingUIState {
  selectedBookingId: null | string;
  statusFilter: "all" | BookingStatus;
}

// Entity adapter for normalized booking collection
export const bookingsAdapter = createEntityAdapter<Booking>({
  sortComparer: (a, b) => a.date.localeCompare(b.date),
});

const initialUIState: BookingUIState = {
  selectedBookingId: null,
  statusFilter: "all",
};

const initialState = {
  entities: bookingsAdapter.getInitialState(),
  ui: initialUIState,
};

export const bookingSlice = createSlice({
  extraReducers: (builder) => {
    // Sync entity state with RTK Query cache updates
    builder.addMatcher(
      bookingApi.endpoints.getBookings.matchFulfilled,
      (state, { payload }) => {
        bookingsAdapter.setAll(state.entities, payload);
      },
    );

    builder.addMatcher(
      bookingApi.endpoints.createBooking.matchFulfilled,
      (state, { payload }) => {
        bookingsAdapter.upsertOne(state.entities, payload);
      },
    );

    builder.addMatcher(
      bookingApi.endpoints.updateBooking.matchFulfilled,
      (state, { payload }) => {
        bookingsAdapter.upsertOne(state.entities, payload);
      },
    );

    builder.addMatcher(
      bookingApi.endpoints.cancelBooking.matchFulfilled,
      (state, action) => {
        const id = action.meta?.arg?.originalArgs;
        if (id) {
          bookingsAdapter.updateOne(state.entities, {
            changes: { status: "cancelled" },
            id,
          });
        }
      },
    );
  },
  initialState,
  name: "booking",
  reducers: {
    clearSelection: (state) => {
      state.ui.selectedBookingId = null;
    },
    setSelectedBookingId: (state, action: PayloadAction<null | string>) => {
      state.ui.selectedBookingId = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<"all" | BookingStatus>) => {
      state.ui.statusFilter = action.payload;
    },
  },
});

export const { clearSelection, setSelectedBookingId, setStatusFilter } =
  bookingSlice.actions;

export const bookingReducer = bookingSlice.reducer;

// Adapter selectors (to be used in selector file)
export const bookingsSelectors = bookingsAdapter.getSelectors<{
  booking: typeof initialState;
}>((state) => state.booking.entities);

export type BookingState = typeof initialState;
