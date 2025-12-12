import { createListenerMiddleware } from "@reduxjs/toolkit";
// import { bookingActions } from "@acme/domains-booking";

export const listenerMiddleware = createListenerMiddleware();

// listenerMiddleware.startListening({
//   actionCreator: bookingActions.goToStep,
//   effect: async (action) => {
//     const step = action.payload;
//     void step;
//   },
// });
