"use client";

import React, { useState } from "react";

import { Box } from "@pegasus/design-system";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  MenuHeader,
  MenuHeaderData,
  MenuHeaderName,
  MenuHeaderPoints,
  PersonIcon,
  StyledAvatar,
  StyledMenu,
  UserData,
  UserMenuContainer,
  UserName,
  UserPoints,
} from "./UserMenu.styled";
import { UserMenuItems } from "./UserMenuItems";
import { UserMenuLogout } from "./UserMenuLogout";

export const UserMenu = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const { data: profile } = useGetProfileOverallQuery();

  const profileText = profile
    ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
    : "---";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <UserMenuContainer
        disableElevation
        onClick={handleClick}
        variant="contained"
      >
        <UserData>
          <UserName variant="body2">{profileText}</UserName>
          <UserPoints variant="h6">{`${profile?.memberCardDetailResponse.totalPoints ?? 0} BolPoints`}</UserPoints>
        </UserData>

        <StyledAvatar sx={{ borderColor: "grey" }}>
          <PersonIcon color="white" />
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
          <StyledAvatar sx={{ borderColor: "primary.main" }}>
            <PersonIcon color="grey" />
          </StyledAvatar>
          <MenuHeaderData>
            <MenuHeaderName>{profileText}</MenuHeaderName>
            <MenuHeaderPoints>{`${profile?.memberCardDetailResponse.totalPoints ?? 0} BolPoints`}</MenuHeaderPoints>
          </MenuHeaderData>
          <Box onClick={handleClose}>
            <ArrowUpIcon />
          </Box>
        </MenuHeader>

        <UserMenuItems handleClose={handleClose} />

        <UserMenuLogout handleClose={handleClose} />
      </StyledMenu>
    </Box>
  );
};
