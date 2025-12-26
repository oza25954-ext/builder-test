import { type ReactNode } from "react";

import { ReduxStoreProvider } from "@pegasus/store";

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  return <ReduxStoreProvider>{children}</ReduxStoreProvider>;
};
