"use client";

import Image from "next/image";

import { AppBar, Toolbar, Box, styled } from "@pegasus/design-system";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: "none",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1, 2),
  minHeight: "64px !important",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

const LogoContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 8,
  cursor: "pointer",
});

const LogoImage = styled(Box)({
  display: "flex",
  alignItems: "center",
  height: 24,
  "& > span": {
    display: "flex",
    alignItems: "center",
    height: "100%",
  },
  "& img": {
    height: "100%",
    width: "auto",
  },
});

const NextBadge = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(0.25, 0.75),
  backgroundColor: theme.palette.mode === "dark" ? "#000000" : "#000000",
  color: "#ffffff",
  borderRadius: "4px",
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.5px",
  marginLeft: theme.spacing(0.5),
  lineHeight: 1,
  height: "18px",
}));

const RightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
  },
}));

export const Header = () => {
  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <LogoContainer>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <LogoImage>
              <Image
                src="/logo-pegasus.svg"
                alt="Pegasus Airlines"
                width={130}
                height={24}
                style={{ height: "24px", width: "130px", objectFit: "contain" }}
              />
            </LogoImage>
            <NextBadge>Next</NextBadge>
          </Box>
        </LogoContainer>

        <RightSection></RightSection>
      </StyledToolbar>
    </StyledAppBar>
  );
};
