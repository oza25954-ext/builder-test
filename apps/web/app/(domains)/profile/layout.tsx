import { PROFILE_PATHS } from "@/constants/paths";
import { useTranslations } from "next-intl";

import {
  ContentContainer,
  ContentWrapper,
  ImageHeaderContainer,
  MainContent,
  ProfileLayoutContainer,
  ProfileSidebarItems,
  ProfileSidebarUser,
  Sidebar,
  SidebarMenu,
  SidebarSupport,
} from "@pegasus/domain-profile";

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
              <ProfileSidebarItems paths={PROFILE_PATHS} />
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
