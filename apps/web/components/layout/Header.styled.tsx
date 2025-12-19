"use client";

import { AppBar, Toolbar, Box, styled } from "@pegasus/design-system";

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: "none",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

export const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1, 2),
  minHeight: "64px",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

export const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  cursor: "pointer",
}));

export const LogoImage = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  height: theme.spacing(3),
  "& > span": {
    display: "flex",
    alignItems: "center",
    height: "100%",
  },
  "& img": {
    height: "100%",
    width: "auto",
  },
}));

export const NextBadge = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(0.25, 0.75),
  backgroundColor: theme.palette.common.black,
  color: theme.palette.common.white,
  borderRadius: theme.shape.borderRadius,
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.5px",
  marginLeft: theme.spacing(0.5),
  lineHeight: 1,
  height: theme.spacing(2.25),
}));

export const RightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
  },
}));
