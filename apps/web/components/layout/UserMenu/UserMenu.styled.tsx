"use client";

import {
  alpha,
  Avatar,
  Box,
  Button,
  Menu,
  MenuItem,
  styled,
  Typography,
} from "@pegasus/design-system";
import { useTheme } from "@pegasus/design-system";

export const UserMenuContainer = styled(Button)(({ theme }) => ({
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.dark, 0.9),
  },
  alignItems: "center",
  backgroundColor: theme.palette.primary.dark,
  borderRadius: 0,
  color: theme.palette.common.white,
  display: "flex",
  height: "100%",
  minWidth: "220px",
  padding: theme.spacing(0, 4),
  textTransform: "none",
  [theme.breakpoints.down("sm")]: {
    minWidth: "165px",
    padding: theme.spacing(0, 2),
  },
}));

export const UserData = styled(Box)(({ theme }) => ({
  alignItems: "flex-end",
  display: "flex",
  flexDirection: "column",
  marginRight: theme.spacing(1.5),
  [theme.breakpoints.down("sm")]: {
    marginRight: theme.spacing(1),
  },
}));

export const UserName = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: 1.1,
}));

export const UserPoints = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: 1.1,
}));

export const StyledAvatar = styled(Avatar)(({ theme }) => ({
  "& .MuiSvgIcon-root": {
    fontSize: "25px",
    [theme.breakpoints.down("sm")]: {
      fontSize: "20px",
    },
  },
  backgroundColor: "transparent",
  border: `2px solid ${theme.palette.common.white}`,
  height: 40,
  marginRight: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    height: 30,
    width: 30,
  },
  width: 40,
}));

export const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
    marginTop: theme.spacing(1),
    width: 270,
  },
}));

export const MenuHeader = styled(Box)(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  padding: theme.spacing(2),
  position: "relative",
}));

export const MenuHeaderData = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginLeft: theme.spacing(1.5),
}));

export const MenuHeaderName = styled(Typography)(({ theme }) => ({
  color: theme.palette.grey[800],
  fontSize: "14px",
  fontWeight: 400,
}));

export const MenuHeaderPoints = styled(Typography)(({ theme }) => ({
  color: theme.palette.grey[800],
  fontSize: "14px",
  fontWeight: 700,
}));

export const StyledMenuItem = styled(MenuItem, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ active, theme }) => ({
  "& .MuiListItemIcon-root": {
    minWidth: 40,
  },
  "& .MuiTypography-root": {
    color: theme.palette.grey[800],
    fontSize: "16px",
    fontWeight: active ? 700 : 400,
  },
  padding: theme.spacing(1.5, 2),
}));

export const LogoutButtonContainer = styled(Box)(({ theme }) => ({
  borderTop: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(2),
  textAlign: "center",
}));

export const LogoutButton = styled(Button)(({ theme }) => ({
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "underline",
  },
  color: theme.palette.grey[800],
  fontSize: "16px",
  fontWeight: 600,
  textDecoration: "underline",
}));

export const ArrowDownIcon = () => (
  <svg
    data-testid="arrow-down-icon"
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

export const PersonIcon = ({ color }: { color?: string }) => {
  const theme = useTheme();
  const iconColor = color || theme.palette.primary.main;
  return (
    <svg
      data-testid="person-icon"
      fill="none"
      height="24"
      viewBox="0 0 32 32"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="16"
        cy="11"
        data-testid="person-icon-circle"
        r="5"
        stroke={iconColor}
        strokeWidth="2"
      />
      <path
        d="M7 27C7 22.0294 11.0294 18 16 18C20.9706 18 25 22.0294 25 27"
        data-testid="person-icon-path"
        stroke={iconColor}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const ArrowUpIcon = ({ color }: { color?: string }) => (
  <svg
    data-testid="arrow-up-icon"
    fill="none"
    height="7"
    viewBox="0 0 11 7"
    width="11"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 6L5.5 1.5L1 6"
      data-testid="arrow-up-icon-path"
      stroke={color || "white"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);
