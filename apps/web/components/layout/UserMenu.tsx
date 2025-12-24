"use client";

import { usePathname, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useState } from "react";

import {
  alpha,
  Box,
  ListItemIcon,
  ListItemText,
  Skeleton,
  useTheme,
} from "@pegasus/design-system";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";

import { PROFILE_PATHS } from "../../constants/paths";

import {
  LogoutButton,
  LogoutButtonContainer,
  MenuHeader,
  MenuHeaderData,
  MenuHeaderName,
  MenuHeaderPoints,
  StyledAvatar,
  StyledMenu,
  StyledMenuItem,
  UserData,
  UserMenuContainer,
  UserName,
  UserPoints,
} from "./UserMenu.styled";

const ArrowDownIcon = () => (
  <svg
    fill="none"
    height="7"
    viewBox="0 0 11 7"
    width="11"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 1L5.5 5.5L10 1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

const PersonIcon = ({ color }: { color?: string }) => {
  const theme = useTheme();
  const iconColor = color || theme.palette.primary.main;
  return (
    <svg
      fill="none"
      height="24"
      viewBox="0 0 32 32"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="11" r="5" stroke={iconColor} strokeWidth="2" />
      <path
        d="M7 27C7 22.0294 11.0294 18 16 18C20.9706 18 25 22.0294 25 27"
        stroke={iconColor}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
};

const ArrowUpIcon = ({ color }: { color?: string }) => (
  <svg
    fill="none"
    height="7"
    viewBox="0 0 11 7"
    width="11"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 6L5.5 1.5L1 6"
      stroke={color || "white"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

export const UserMenu = () => {
  const t = useTranslations("profile");
  const commonT = useTranslations("common");
  const theme = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const { data: profile, isLoading } = useGetProfileOverallQuery();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleItemClick = (path: string) => {
    router.push(path);
    handleClose();
  };

  const menuItems = [
    {
      icon: "/icons/sidebar-points.svg",
      label: t("points.status.title"),
      link: PROFILE_PATHS.POINTS,
    },
    {
      icon: "/icons/sidebar-travel.svg",
      label: t("layout.menu.travel"),
      link: PROFILE_PATHS.TRAVEL,
    },
    {
      icon: "/icons/sidebar-campaigns.svg",
      label: t("layout.menu.campaigns"),
      link: PROFILE_PATHS.CAMPAIGNS,
    },
    {
      icon: "/icons/sidebar-settings.svg",
      label: t("layout.menu.settings"),
      link: PROFILE_PATHS.MEMBERSHIP,
    },
  ];

  if (isLoading) {
    return (
      <UserMenuContainer disabled disableElevation variant="contained">
        <UserData>
          <Skeleton
            height={16}
            sx={{ bgcolor: alpha(theme.palette.common.white, 0.3) }}
            width={80}
          />
          <Skeleton
            height={20}
            sx={{ bgcolor: alpha(theme.palette.common.white, 0.3) }}
            width={100}
          />
        </UserData>
        <Skeleton
          height={40}
          sx={{ bgcolor: alpha(theme.palette.common.white, 0.3), ml: 1 }}
          variant="circular"
          width={40}
        />
      </UserMenuContainer>
    );
  }

  return (
    <Box>
      <UserMenuContainer
        disableElevation
        onClick={handleClick}
        variant="contained"
      >
        <UserData>
          <UserName variant="body2">
            {profile
              ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
              : "---"}
          </UserName>
          <UserPoints variant="h6">{`${profile?.memberCardDetailResponse.totalPoints ?? 0} BolPoints`}</UserPoints>
        </UserData>
        <StyledAvatar>
          <PersonIcon color={theme.palette.common.white} />
        </StyledAvatar>
        <ArrowDownIcon />
      </UserMenuContainer>

      <StyledMenu
        anchorEl={anchorEl}
        anchorOrigin={{
          horizontal: "right",
          vertical: "bottom",
        }}
        onClose={handleClose}
        open={open}
        transformOrigin={{
          horizontal: "right",
          vertical: "top",
        }}
      >
        <MenuHeader>
          <StyledAvatar sx={{ borderColor: theme.palette.primary.main }}>
            <PersonIcon color={theme.palette.primary.main} />
          </StyledAvatar>
          <MenuHeaderData>
            <MenuHeaderName>
              {profile
                ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
                : "---"}
            </MenuHeaderName>
            <MenuHeaderPoints>{`${profile?.memberCardDetailResponse.totalPoints ?? 0} BolPoints`}</MenuHeaderPoints>
          </MenuHeaderData>
          <Box
            onClick={handleClose}
            sx={{ cursor: "pointer", position: "absolute", right: 16, top: 20 }}
          >
            <ArrowUpIcon color={theme.palette.primary.main} />
          </Box>
        </MenuHeader>

        {menuItems.map((item) => (
          <StyledMenuItem
            active={pathname === item.link}
            key={item.label}
            onClick={() => handleItemClick(item.link)}
          >
            <ListItemIcon>
              <Image alt={item.label} height={24} src={item.icon} width={24} />
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </StyledMenuItem>
        ))}

        <LogoutButtonContainer>
          <LogoutButton fullWidth onClick={handleClose}>
            {commonT("header.logout")}
          </LogoutButton>
        </LogoutButtonContainer>
      </StyledMenu>
    </Box>
  );
};
