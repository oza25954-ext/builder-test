"use client";

import Image from "next/image";
import {
  Avatar,
  Box,
  Typography,
  Skeleton,
  useTheme,
} from "@pegasus/design-system";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { PROFILE_PATHS } from "@/constants/paths";
import { formatDate } from "@pegasus/utils";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";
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

const PersonIcon = ({ color }: { color?: string }) => {
  const theme = useTheme();
  const iconColor = color || theme.palette.primary.main;
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="11" r="5" stroke={iconColor} strokeWidth="1.5" />
      <path
        d="M7 27C7 22.0294 11.0294 18 16 18C20.9706 18 25 22.0294 25 27"
        stroke={iconColor}
        strokeWidth="1.5"
        strokeLinecap="round"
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
      id: "points",
      label: t("menu.points"),
      href: PROFILE_PATHS.POINTS,
      icon: "/icons/sidebar-points.svg",
      migrated: true,
    },
    {
      id: "travel",
      label: t("menu.travel"),
      href: PROFILE_PATHS.TRAVEL,
      icon: "/icons/sidebar-travel.svg",
      migrated: false,
    },
    {
      id: "campaigns",
      label: t("menu.campaigns"),
      href: PROFILE_PATHS.CAMPAIGNS,
      icon: "/icons/sidebar-campaigns.svg",
      migrated: false,
    },
    {
      id: "membership",
      label: t("menu.settings"),
      href: PROFILE_PATHS.MEMBERSHIP,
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
                  {isLoading ? (
                    <Skeleton variant="circular" width="100%" height="100%" />
                  ) : (
                    <Avatar
                      src={undefined}
                      sx={{
                        width: "100%",
                        height: "100%",
                        bgcolor: "transparent",
                      }}
                    >
                      <PersonIcon />
                    </Avatar>
                  )}
                </SidebarAvatarContainer>
                {isLoading ? (
                  <Skeleton width={120} height={24} />
                ) : (
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: "24px",
                      fontWeight: 700,
                      color: theme.palette.text.primary,
                      letterSpacing: "0.2px",
                      lineHeight: 1.2,
                    }}
                  >
                    {profile
                      ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
                      : "---"}
                  </Typography>
                )}
              </Box>
              {isLoading ? (
                <Skeleton width="100%" height={20} sx={{ mt: 1 }} />
              ) : (
                <Box sx={{ width: "100%", mt: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: "16px",
                      lineHeight: 1.5,
                      display: "block",
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      pb: 2,
                    }}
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
