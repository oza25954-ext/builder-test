"use client";

import { Box, styled } from "@pegasus/design-system";

import { Footer, FooterProps } from "./Footer";
import { Header } from "./Header";

export type AppLayoutProps = {
  children: React.ReactNode;
  header?: React.ReactNode;
  footerProps?: FooterProps;
  showHeader?: boolean;
  showFooter?: boolean;
};

const LayoutContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
});

const MainContent = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
});

export const AppLayout = ({
  children,
  header,
  footerProps,
  showHeader = true,
  showFooter = true,
}: AppLayoutProps) => {
  return (
    <LayoutContainer>
      {showHeader && (header || <Header />)}
      <MainContent>{children}</MainContent>
      {showFooter && <Footer {...footerProps} />}
    </LayoutContainer>
  );
};
