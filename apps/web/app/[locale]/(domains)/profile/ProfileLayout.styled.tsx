"use client";

import { Box, Container, styled } from "@pegasus/design-system";

export const ProfileLayoutContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
}));

export const ImageHeaderContainer = styled(Box)(({ theme }) => ({
  alignItems: "center",
  backgroundColor: theme.palette.info.main,
  backgroundImage: "url('/backgrounds/airplane.svg')",
  backgroundPosition: "center 24px",
  backgroundRepeat: "no-repeat",
  backgroundSize: "auto",
  display: "flex",
  flexShrink: 0,
  height: "288px",
  justifyContent: "center",
  position: "relative",
  width: "100%",
}));

export const ContentWrapper = styled(Container)(({ theme }) => ({
  marginTop: "-164px", // Adjusted for exact legacy overlap
  paddingBottom: theme.spacing(6),
  position: "relative",
  zIndex: 2,
}));

export const ContentContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  borderRadius: "4px", // Legacy uses smaller radius
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
  display: "flex",
  flexDirection: "column",
  minHeight: "600px",
  overflow: "hidden",
  padding: theme.spacing(3), // Restored padding
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
  },
}));

export const Sidebar = styled(Box)(({ theme }) => ({
  backgroundColor: "transparent", // Matching ContentContainer background
  display: "flex",
  flexDirection: "column",
  [theme.breakpoints.up("md")]: {
    borderRight: `1px solid ${theme.palette.grey[200]}`,
    flexShrink: 0,
    width: "280px",
  },
  width: "100%",
}));

export const SidebarUserSection = styled(Box)(({ theme }) => ({
  alignItems: "flex-start",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  padding: theme.spacing(4, 3, 3, 3),
}));

export const SidebarAvatarContainer = styled(Box)(({ theme }) => ({
  alignItems: "center",
  border: `1.5px solid ${theme.palette.primary.main}`,
  borderRadius: "50%",
  display: "flex",
  flexShrink: 0,
  height: 56,
  justifyContent: "center",
  width: 56,
}));

export const SidebarMenu = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(2, 0),
}));

export const SidebarMenuItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ active, theme }) => ({
  "&:hover": {
    backgroundColor: theme.palette.grey[50],
    color: theme.palette.text.primary,
  },
  "& img": {
    height: "24px",
    opacity: active ? 1 : 0.7,
    width: "24px",
  },
  alignItems: "center",
  backgroundColor: "transparent",
  borderLeft: active
    ? `4px solid ${theme.palette.primary.main}`
    : "4px solid transparent",
  color: active ? theme.palette.text.primary : theme.palette.grey[600],
  cursor: "pointer",
  display: "flex",
  fontWeight: active ? 700 : 400,
  gap: theme.spacing(2.5),
  marginLeft: "-4px", // Offset the borderLeft tokeep text aligned
  padding: theme.spacing(2, 4), // Legacy padding
  transition: "all 0.2s ease",
}));

export const SidebarSupport = styled(Box)(({ theme }) => ({
  borderTop: `1px solid ${theme.palette.grey[100]}`,
  color: theme.palette.grey[600],
  fontSize: "13.5px",
  lineHeight: "1.7",
  margin: theme.spacing(0, 0),
  padding: theme.spacing(2, 4, 4, 4), // Reduced top padding to follow menu
}));

export const MainContent = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100], // Darker background for content area to make individual cards pop
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: theme.spacing(3),
  padding: theme.spacing(4),
}));
