"use client";

import { Box, Container, Link, Stack, styled } from "@pegasus/design-system";

export const StyledFooter = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[900],
  color: theme.palette.grey[300],
  padding: theme.spacing(4, 0),
  marginTop: "auto",
}));

export const FooterContainer = styled(Container)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(2),
  },
}));

export const LogoContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 16,
  "& img": {
    height: "20px",
    width: "auto",
    filter: "brightness(0) invert(1)",
  },
});

export const LinksContainer = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: theme.spacing(2, 3),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(1),
  },
}));

export const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.grey[300],
  textDecoration: "none",
  fontSize: "0.875rem",
  "&:hover": {
    color: theme.palette.grey[100],
    textDecoration: "underline",
  },
}));

export const BottomSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  gap: theme.spacing(1),
  paddingTop: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.grey[800]}`,
  textAlign: "center",
}));
