"use client";

import { Box, styled, Container } from "@pegasus/design-system";

export const ProfileLayoutContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  backgroundColor: theme.palette.grey[100],
}));

export const ImageHeaderContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "288px",
  flexShrink: 0,
  backgroundColor: theme.palette.info.main,
  backgroundImage: "url('/backgrounds/airplane.svg')",
  backgroundRepeat: "no-repeat",
  backgroundSize: "auto",
  backgroundPosition: "center 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
}));

export const ContentWrapper = styled(Container)(({ theme }) => ({
  marginTop: "-164px", // Adjusted for exact legacy overlap
  position: "relative",
  zIndex: 2,
  paddingBottom: theme.spacing(6),
}));

export const ContentContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  borderRadius: "4px", // Legacy uses smaller radius
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
  minHeight: "600px",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  padding: theme.spacing(3), // Restored padding
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
  },
}));

export const Sidebar = styled(Box)(({ theme }) => ({
  width: "100%",
  backgroundColor: "transparent", // Matching ContentContainer background
  display: "flex",
  flexDirection: "column",
  [theme.breakpoints.up("md")]: {
    width: "280px",
    flexShrink: 0,
    borderRight: `1px solid ${theme.palette.grey[200]}`,
  },
}));

export const SidebarUserSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4, 3, 2, 3),
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  alignItems: "flex-start",
}));

export const SidebarAvatarContainer = styled(Box)(({ theme }) => ({
  width: 52,
  height: 52,
  borderRadius: "50%",
  border: `1.5px solid ${theme.palette.primary.main}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "2px",
}));

export const SidebarMenu = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 0),
  display: "flex",
  flexDirection: "column",
}));

export const SidebarMenuItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ theme, active }) => ({
  padding: theme.spacing(2, 4), // Legacy padding
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2.5),
  cursor: "pointer",
  transition: "all 0.2s ease",
  color: active ? theme.palette.text.primary : theme.palette.grey[600],
  fontWeight: active ? 700 : 400,
  backgroundColor: "transparent",
  borderLeft: active
    ? `4px solid ${theme.palette.primary.main}`
    : "4px solid transparent",
  marginLeft: "-4px", // Offset the borderLeft tokeep text aligned
  "&:hover": {
    backgroundColor: theme.palette.grey[50],
    color: theme.palette.text.primary,
  },
  "& img": {
    width: "24px",
    height: "24px",
    opacity: active ? 1 : 0.7,
  },
}));

export const SidebarSupport = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 4, 4, 4), // Reduced top padding to follow menu
  fontSize: "13.5px",
  color: theme.palette.grey[600],
  lineHeight: "1.7",
  borderTop: `1px solid ${theme.palette.grey[100]}`,
  margin: theme.spacing(0, 0),
}));

export const MainContent = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(4),
  backgroundColor: theme.palette.grey[100], // Darker background for content area to make individual cards pop
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
}));
