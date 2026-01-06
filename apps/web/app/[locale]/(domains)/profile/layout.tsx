import { useTranslations } from "next-intl";

import {
  ContentContainer,
  ContentWrapper,
  ImageHeaderContainer,
  MainContent,
  ProfileLayoutContainer,
  Sidebar,
  SidebarMenu,
  SidebarSupport,
} from "./layout.styled";
import { ProfileSidebarItems } from "./ProfileSidebarItems";
import { ProfileSidebarUser } from "./ProfileSidebarUser";

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const t = useTranslations("profile.layout");

  return (
    <ProfileLayoutContainer>
      <ImageHeaderContainer />

      <ContentWrapper maxWidth="lg">
        <ContentContainer>
          <Sidebar>
            <ProfileSidebarUser />

            <SidebarMenu>
              <ProfileSidebarItems />
            </SidebarMenu>

            <SidebarSupport>
              {t("support", { phone: "0 (850) 399 17 01" })}
            </SidebarSupport>
          </Sidebar>
          <MainContent>{children}</MainContent>
        </ContentContainer>
      </ContentWrapper>
    </ProfileLayoutContainer>
  );
};

export default ProfileLayout;
