"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import {
  Box,
  ListItemIcon,
  ListItemText,
  useTheme,
  Skeleton,
  alpha,
} from "@pegasus/design-system";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";
import {
  UserMenuContainer,
  UserData,
  UserName,
  UserPoints,
  StyledAvatar,
  StyledMenu,
  MenuHeader,
  MenuHeaderData,
  MenuHeaderName,
  MenuHeaderPoints,
  StyledMenuItem,
  LogoutButtonContainer,
  LogoutButton,
} from "./UserMenu.styled";
import { PROFILE_PATHS } from "../../constants/paths";

const ArrowDownIcon = () => (
  <svg
    width="11"
    height="7"
    viewBox="0 0 11 7"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 1L5.5 5.5L10 1"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PersonIcon = ({ color }: { color?: string }) => {
  const theme = useTheme();
  const iconColor = color || theme.palette.primary.main;
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="11" r="5" stroke={iconColor} strokeWidth="2" />
      <path
        d="M7 27C7 22.0294 11.0294 18 16 18C20.9706 18 25 22.0294 25 27"
        stroke={iconColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

const ArrowUpIcon = ({ color }: { color?: string }) => (
  <svg
    width="11"
    height="7"
    viewBox="0 0 11 7"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 6L5.5 1.5L1 6"
      stroke={color || "white"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const UserMenu = () => {
  const t = useTranslations("profile");
  const commonT = useTranslations("common");
  const theme = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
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
      label: t("points.status.title"),
      icon: "/icons/sidebar-points.svg",
      link: PROFILE_PATHS.POINTS,
    },
    {
      label: t("layout.menu.travel"),
      icon: "/icons/sidebar-travel.svg",
      link: PROFILE_PATHS.TRAVEL,
    },
    {
      label: t("layout.menu.campaigns"),
      icon: "/icons/sidebar-campaigns.svg",
      link: PROFILE_PATHS.CAMPAIGNS,
    },
    {
      label: t("layout.menu.settings"),
      icon: "/icons/sidebar-settings.svg",
      link: PROFILE_PATHS.MEMBERSHIP,
    },
  ];

  if (isLoading) {
    return (
      <UserMenuContainer variant="contained" disableElevation disabled>
        <UserData>
          <Skeleton
            width={80}
            height={16}
            sx={{ bgcolor: alpha(theme.palette.common.white, 0.3) }}
          />
          <Skeleton
            width={100}
            height={20}
            sx={{ bgcolor: alpha(theme.palette.common.white, 0.3) }}
          />
        </UserData>
        <Skeleton
          variant="circular"
          width={40}
          height={40}
          sx={{ ml: 1, bgcolor: alpha(theme.palette.common.white, 0.3) }}
        />
      </UserMenuContainer>
    );
  }

  return (
    <Box>
      <UserMenuContainer
        onClick={handleClick}
        variant="contained"
        disableElevation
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
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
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
            sx={{ position: "absolute", right: 16, top: 20, cursor: "pointer" }}
            onClick={handleClose}
          >
            <ArrowUpIcon color={theme.palette.primary.main} />
          </Box>
        </MenuHeader>

        {menuItems.map((item) => (
          <StyledMenuItem
            key={item.label}
            onClick={() => handleItemClick(item.link)}
            active={pathname === item.link}
          >
            <ListItemIcon>
              <Image src={item.icon} alt={item.label} width={24} height={24} />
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
