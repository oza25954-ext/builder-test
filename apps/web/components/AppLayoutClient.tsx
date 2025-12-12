"use client";

import { AppLayout } from "./layout/AppLayout";

import { HeaderWithState } from "./HeaderWithState";

type AppLayoutClientProps = {
  children: React.ReactNode;
};

export const AppLayoutClient = ({ children }: AppLayoutClientProps) => {
  return (
    <AppLayout header={<HeaderWithState logoUrl="/" />}>{children}</AppLayout>
  );
};
