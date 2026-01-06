import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { type ReactNode } from "react";

import { PegasusThemeProvider, SnackbarProvider } from "@pegasus/design-system";
import { ReduxStoreProvider } from "@pegasus/store";

type ProvidersProps = {
  children: ReactNode;
};

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <AppRouterCacheProvider>
      <PegasusThemeProvider>
        <SnackbarProvider>
          <ReduxStoreProvider>{children}</ReduxStoreProvider>
        </SnackbarProvider>
      </PegasusThemeProvider>
    </AppRouterCacheProvider>
  );
};
