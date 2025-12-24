import { LayoutContainer, MainContent } from "./AppLayout.styled";
import { Footer } from "./Footer";
import { Header } from "./Header";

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
