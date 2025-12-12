import {
  createSlice,
  createEntityAdapter,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Booking, BookingStatus } from "../models/Booking";
import { bookingApi } from "../api/bookingApi";

export interface BookingUIState {
  selectedBookingId: string | null;
  statusFilter: BookingStatus | "all";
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
  ui: initialUIState,
  entities: bookingsAdapter.getInitialState(),
};

export const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSelectedBookingId: (state, action: PayloadAction<string | null>) => {
      state.ui.selectedBookingId = action.payload;
    },
    clearSelection: (state) => {
      state.ui.selectedBookingId = null;
    },
    setStatusFilter: (state, action: PayloadAction<BookingStatus | "all">) => {
      state.ui.statusFilter = action.payload;
    },
  },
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
            id,
            changes: { status: "cancelled" },
          });
        }
      },
    );
  },
});

export const { setSelectedBookingId, clearSelection, setStatusFilter } =
  bookingSlice.actions;

export const bookingReducer = bookingSlice.reducer;

// Adapter selectors (to be used in selector file)
export const bookingsSelectors = bookingsAdapter.getSelectors<{
  booking: typeof initialState;
}>((state) => state.booking.entities);

export type BookingState = typeof initialState;
