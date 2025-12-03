import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

import { Footer, FooterProps } from "./Footer";
import { Header, HeaderProps } from "./Header";

export type AppLayoutProps = {
  children: React.ReactNode;
  headerProps?: HeaderProps;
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
  headerProps,
  header,
  footerProps,
  showHeader = true,
  showFooter = true,
}: AppLayoutProps) => {
  return (
    <LayoutContainer>
      {showHeader && (header || <Header {...headerProps} />)}
      <MainContent>{children}</MainContent>
      {showFooter && <Footer {...footerProps} />}
    </LayoutContainer>
  );
};
