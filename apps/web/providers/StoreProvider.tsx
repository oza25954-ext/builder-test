import { type ReactNode } from "react";

import { bookingSlice } from "@pegasus/domain-booking";
import { ReduxStoreProvider } from "@pegasus/store";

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
