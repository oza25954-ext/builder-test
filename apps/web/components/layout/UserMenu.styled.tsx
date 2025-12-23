"use client";

import {
  styled,
  Box,
  Button,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  alpha,
} from "@pegasus/design-system";

export const UserMenuContainer = styled(Button)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  height: "100%",
  padding: theme.spacing(0, 4),
  backgroundColor: theme.palette.primary.dark,
  color: theme.palette.common.white,
  textTransform: "none",
  borderRadius: 0,
  minWidth: "220px",
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.dark, 0.9),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0, 2),
    minWidth: "165px",
  },
}));

export const UserData = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  marginRight: theme.spacing(1.5),
  [theme.breakpoints.down("sm")]: {
    marginRight: theme.spacing(1),
  },
}));

export const UserName = styled(Typography)(({ theme }) => ({
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: 1.1,
  color: theme.palette.common.white,
}));

export const UserPoints = styled(Typography)(({ theme }) => ({
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: 1.1,
  color: theme.palette.common.white,
}));

export const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 40,
  height: 40,
  border: `2px solid ${theme.palette.common.white}`,
  backgroundColor: "transparent",
  marginRight: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    width: 30,
    height: 30,
  },
  "& .MuiSvgIcon-root": {
    fontSize: "25px",
    [theme.breakpoints.down("sm")]: {
      fontSize: "20px",
    },
  },
}));

export const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    width: 270,
    marginTop: theme.spacing(1),
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
  },
}));

export const MenuHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(2),
  position: "relative",
}));

export const MenuHeaderData = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginLeft: theme.spacing(1.5),
}));

export const MenuHeaderName = styled(Typography)(({ theme }) => ({
  fontSize: "14px",
  fontWeight: 400,
  color: theme.palette.grey[800],
}));

export const MenuHeaderPoints = styled(Typography)(({ theme }) => ({
  fontSize: "14px",
  fontWeight: 700,
  color: theme.palette.grey[800],
}));

export const StyledMenuItem = styled(MenuItem, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ theme, active }) => ({
  padding: theme.spacing(1.5, 2),
  "& .MuiListItemIcon-root": {
    minWidth: 40,
  },
  "& .MuiTypography-root": {
    fontSize: "16px",
    color: theme.palette.grey[800],
    fontWeight: active ? 700 : 400,
  },
}));

export const LogoutButtonContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.divider}`,
  textAlign: "center",
}));

export const LogoutButton = styled(Button)(({ theme }) => ({
  textDecoration: "underline",
  color: theme.palette.grey[800],
  fontWeight: 600,
  fontSize: "16px",
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "underline",
  },
}));
