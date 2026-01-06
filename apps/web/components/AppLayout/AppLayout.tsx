import { Footer } from "../Footer";
import { Header } from "../Header";

import { LayoutContainer, MainContent } from "./AppLayout.styled";

export type AppLayoutProps = {
  children: React.ReactNode;
};

export const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <LayoutContainer>
      <Header />

      <MainContent>{children}</MainContent>

      <Footer />
    </LayoutContainer>
  );
};
