import { ReactNode } from "react";
import { StoreProvider as ReduxStoreProvider } from "@pegasus/store";
import { bookingSlice } from "@pegasus/domain-booking";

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
