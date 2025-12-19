"use client";

import Image from "next/image";
import { Avatar, Box, Typography, Divider } from "@pegasus/design-system";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import {
  ProfileLayoutContainer,
  ImageHeaderContainer,
  ContentWrapper,
  ContentContainer,
  Sidebar,
  MainContent,
  SidebarUserSection,
  SidebarAvatarContainer,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSupport,
} from "./ProfileLayout.styled";

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const t = useTranslations("profile.layout");
  const pathname = usePathname();

  const menuItems = [
    {
      id: "points",
      label: t("menu.points"),
      href: "/profile/points",
      icon: "/icons/sidebar-points.svg",
      migrated: true,
    },
    {
      id: "travel",
      label: t("menu.travel"),
      href: "/profile/travel",
      icon: "/icons/sidebar-travel.svg",
      migrated: false,
    },
    {
      id: "campaigns",
      label: t("menu.campaigns"),
      href: "/profile/campaigns",
      icon: "/icons/sidebar-campaigns.svg",
      migrated: false,
    },
    {
      id: "membership",
      label: t("menu.settings"),
      href: "/profile/membership",
      icon: "/icons/sidebar-settings.svg",
      migrated: false,
    },
  ];

  return (
    <ProfileLayoutContainer>
      <ImageHeaderContainer />
      <ContentWrapper maxWidth="lg">
        <ContentContainer>
          <Sidebar>
            <SidebarUserSection>
              <Box display="flex" alignItems="center" gap={2}>
                <SidebarAvatarContainer>
                  <Avatar
                    sx={{
                      width: "100%",
                      height: "100%",
                      bgcolor: "transparent",
                      color: "primary.main",
                    }}
                  >
                    <span style={{ fontSize: "28px" }}>👤</span>
                  </Avatar>
                </SidebarAvatarContainer>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "text.primary",
                    letterSpacing: "0.5px",
                  }}
                >
                  OZAN MANAV
                </Typography>
              </Box>
              <Typography
                variant="caption"
                sx={{
                  mt: 1.5,
                  color: "text.secondary",
                  fontSize: "12px",
                  lineHeight: 1.4,
                }}
              >
                {t("memberSince", { date: "23 Ekim 2025" })}
              </Typography>
            </SidebarUserSection>

            <Divider sx={{ mx: 3, opacity: 0.6 }} />

            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.href;

                if (item.migrated) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      style={{ textDecoration: "none" }}
                    >
                      <SidebarMenuItem active={isActive}>
                        <Image
                          src={item.icon}
                          alt=""
                          width={24}
                          height={24}
                          style={{ filter: isActive ? "none" : undefined }}
                        />
                        <Typography
                          variant="body2"
                          sx={{ fontSize: "14px", fontWeight: "inherit" }}
                        >
                          {item.label}
                        </Typography>
                      </SidebarMenuItem>
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    style={{ textDecoration: "none" }}
                  >
                    <SidebarMenuItem active={isActive}>
                      <Image
                        src={item.icon}
                        alt=""
                        width={24}
                        height={24}
                        style={{ filter: isActive ? "none" : undefined }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontSize: "14px", fontWeight: "inherit" }}
                      >
                        {item.label}
                      </Typography>
                    </SidebarMenuItem>
                  </a>
                );
              })}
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
