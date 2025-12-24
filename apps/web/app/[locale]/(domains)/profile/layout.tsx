"use client";

import { PROFILE_PATHS } from "@/constants/paths";
import { Link, usePathname } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import {
  Avatar,
  Box,
  Skeleton,
  Typography,
  useTheme,
} from "@pegasus/design-system";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";
import { formatDate } from "@pegasus/utils";

import {
  ContentContainer,
  ContentWrapper,
  ImageHeaderContainer,
  MainContent,
  ProfileLayoutContainer,
  Sidebar,
  SidebarAvatarContainer,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSupport,
  SidebarUserSection,
} from "./ProfileLayout.styled";

const PersonIcon = ({ color }: { color?: string }) => {
  const theme = useTheme();
  const iconColor = color || theme.palette.primary.main;
  return (
    <svg
      fill="none"
      height="32"
      viewBox="0 0 32 32"
      width="32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="11" r="5" stroke={iconColor} strokeWidth="1.5" />
      <path
        d="M7 27C7 22.0294 11.0294 18 16 18C20.9706 18 25 22.0294 25 27"
        stroke={iconColor}
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const t = useTranslations("profile.layout");
  const theme = useTheme();
  const locale = useLocale();
  const pathname = usePathname();
  const { data: profile, isLoading } = useGetProfileOverallQuery();

  const menuItems = [
    {
      href: PROFILE_PATHS.POINTS,
      icon: "/icons/sidebar-points.svg",
      id: "points",
      label: t("menu.points"),
      migrated: true,
    },
    {
      href: PROFILE_PATHS.TRAVEL,
      icon: "/icons/sidebar-travel.svg",
      id: "travel",
      label: t("menu.travel"),
      migrated: false,
    },
    {
      href: PROFILE_PATHS.CAMPAIGNS,
      icon: "/icons/sidebar-campaigns.svg",
      id: "campaigns",
      label: t("menu.campaigns"),
      migrated: false,
    },
    {
      href: PROFILE_PATHS.MEMBERSHIP,
      icon: "/icons/sidebar-settings.svg",
      id: "membership",
      label: t("menu.settings"),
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
              <Box alignItems="center" display="flex" gap={2}>
                <SidebarAvatarContainer>
                  {isLoading ? (
                    <Skeleton height="100%" variant="circular" width="100%" />
                  ) : (
                    <Avatar
                      src={undefined}
                      sx={{
                        bgcolor: "transparent",
                        height: "100%",
                        width: "100%",
                      }}
                    >
                      <PersonIcon />
                    </Avatar>
                  )}
                </SidebarAvatarContainer>
                {isLoading ? (
                  <Skeleton height={24} width={120} />
                ) : (
                  <Typography
                    sx={{
                      color: theme.palette.text.primary,
                      fontSize: "24px",
                      fontWeight: 700,
                      letterSpacing: "0.2px",
                      lineHeight: 1.2,
                    }}
                    variant="h6"
                  >
                    {profile
                      ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
                      : "---"}
                  </Typography>
                )}
              </Box>
              {isLoading ? (
                <Skeleton height={20} sx={{ mt: 1 }} width="100%" />
              ) : (
                <Box sx={{ mt: 1, width: "100%" }}>
                  <Typography
                    sx={{
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      color: theme.palette.text.secondary,
                      display: "block",
                      fontSize: "16px",
                      lineHeight: 1.5,
                      pb: 2,
                    }}
                    variant="caption"
                  >
                    {profile?.memberProfileResponse.member.startDate
                      ? t("memberSince", {
                          date: formatDate(
                            profile.memberProfileResponse.member.startDate,
                            locale,
                          ),
                        })
                      : "---"}
                  </Typography>
                </Box>
              )}
            </SidebarUserSection>

            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.href;

                if (item.migrated) {
                  return (
                    <Link
                      href={item.href}
                      key={item.id}
                      style={{ textDecoration: "none" }}
                    >
                      <SidebarMenuItem active={isActive}>
                        <Image
                          alt=""
                          height={24}
                          src={item.icon}
                          style={{ filter: isActive ? "none" : undefined }}
                          width={24}
                        />
                        <Typography
                          sx={{ fontSize: "14px", fontWeight: "inherit" }}
                          variant="body2"
                        >
                          {item.label}
                        </Typography>
                      </SidebarMenuItem>
                    </Link>
                  );
                }

                return (
                  <a
                    href={item.href}
                    key={item.id}
                    style={{ textDecoration: "none" }}
                  >
                    <SidebarMenuItem active={isActive}>
                      <Image
                        alt=""
                        height={24}
                        src={item.icon}
                        style={{ filter: isActive ? "none" : undefined }}
                        width={24}
                      />
                      <Typography
                        sx={{ fontSize: "14px", fontWeight: "inherit" }}
                        variant="body2"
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
