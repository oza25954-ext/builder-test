import { bookingSlice } from "@pegasus/domain-booking";
import { ReduxStoreProvider } from "@pegasus/store";
import { type ReactNode } from "react";

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ReduxStoreProvider
      domainReducers={{
        booking: bookingSlice.reducer,
      }}
    >
      {children}
    </ReduxStoreProvider>
  );
};
