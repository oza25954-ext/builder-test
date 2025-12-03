"use client";

import { AppLayout } from "@pegasus/design-system";

import { HeaderWithState } from "./HeaderWithState";

type AppLayoutClientProps = {
  children: React.ReactNode;
};

export function AppLayoutClient({ children }: AppLayoutClientProps) {
  return (
    <AppLayout header={<HeaderWithState logoUrl="/" />}>{children}</AppLayout>
  );
}
