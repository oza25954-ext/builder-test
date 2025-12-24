"use client";

import { AppBar, Box, styled, Toolbar } from "@pegasus/design-system";

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  borderBottom: `1px solid ${theme.palette.divider}`,
  boxShadow: "none",
  color: theme.palette.primary.contrastText,
}));

export const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  minHeight: "64px",
  [theme.breakpoints.down("sm")]: {
    minHeight: "56px",
  },
}));

export const LogoContainer = styled(Box)(({ theme }) => ({
  alignItems: "center",
  cursor: "pointer",
  display: "flex",
  gap: theme.spacing(1),
}));

export const LogoImage = styled(Box)(({ theme }) => ({
  "& > span": {
    alignItems: "center",
    display: "flex",
    height: "100%",
  },
  "& img": {
    height: "100%",
    width: "auto",
  },
  alignItems: "center",
  display: "flex",
  height: theme.spacing(3),
}));

export const NextBadge = styled(Box)(({ theme }) => ({
  alignItems: "center",
  backgroundColor: theme.palette.common.black,
  borderRadius: theme.shape.borderRadius,
  color: theme.palette.common.white,
  display: "inline-flex",
  fontSize: "10px",
  fontWeight: 600,
  height: theme.spacing(2.25),
  justifyContent: "center",
  letterSpacing: "0.5px",
  lineHeight: 1,
  marginLeft: theme.spacing(0.5),
  padding: theme.spacing(0.25, 0.75),
}));

export const RightSection = styled(Box)(({ theme }) => ({
  alignItems: "stretch",
  display: "flex",
  gap: 0,
  height: "64px",
  [theme.breakpoints.down("sm")]: {
    height: "56px",
  },
}));
