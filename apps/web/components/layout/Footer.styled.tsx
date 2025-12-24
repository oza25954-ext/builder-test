"use client";

import {
  Box,
  Container,
  Link,
  Stack,
  styled,
  Typography,
} from "@pegasus/design-system";

export const StyledFooter = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.text.primary,
  color: theme.palette.text.disabled,
  display: "flex",
  flexDirection: "column",
  marginTop: "auto",
  minHeight: "185px",
  padding: theme.spacing(0, 1.25),
}));

export const FooterContainer = styled(Container)({
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  padding: 0,
});

export const LogoContainer = styled(Box)(({ theme }) => ({
  "& img": {
    height: "23px",
    width: "130px",
  },
  alignSelf: "center",
  marginTop: theme.spacing(3.0625), // 24.5px
  [theme.breakpoints.down("sm")]: {
    "& img": {
      height: "15.3px",
      width: "87px",
    },
    marginTop: theme.spacing(2.425), // 19.4px
  },
}));

export const LinksContainer = styled(Stack)(({ theme }) => ({
  alignItems: "center",
  flexDirection: "row",
  justifyContent: "center",
  marginTop: theme.spacing(3.4375), // 27.5px
  [theme.breakpoints.down("sm")]: {
    flexFlow: "wrap",
    gap: theme.spacing(2.25, 3.375), // 18px 27px
  },
}));

export const FooterLink = styled(Link)(({ theme }) => ({
  "&:hover": {
    color: theme.palette.common.white,
  },
  color: theme.palette.text.disabled,
  fontSize: "14px",
  fontWeight: 600,
  textDecoration: "none",
  [theme.breakpoints.down("sm")]: {
    fontSize: "12px",
    fontWeight: 700,
  },
  [theme.breakpoints.up("md")]: {
    "&:not(:first-of-type)": {
      marginLeft: theme.spacing(3.375), // 27px
    },
  },
}));

export const Separator = styled(Box)(({ theme }) => ({
  color: theme.palette.text.disabled,
  fontSize: "14px",
  margin: "0 27px",
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

export const BottomSection = styled(Box)(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "center",
  marginTop: "27px",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    marginTop: "24px",
  },
  width: "100%",
}));

export const CopyrightItem = styled(Box)(({ theme }) => ({
  color: theme.palette.grey[200],
  fontSize: "14px",
  fontWeight: 400,
  textAlign: "center",
  [theme.breakpoints.down("sm")]: {
    "&:first-of-type": {
      width: "196px",
    },
    "&:last-child": {
      margin: theme.spacing(3, 0), // 24px
    },
  },
  [theme.breakpoints.up("md")]: {
    "&:not(:first-of-type)": {
      marginLeft: theme.spacing(2.5), // 20px
    },
  },
}));

export const IataContainer = styled(Box)(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  [theme.breakpoints.down("sm")]: {
    marginLeft: 0,
  },
}));

export const IataText = styled(Typography)(({ theme }) => ({
  color: theme.palette.grey[200],
  marginLeft: "12px",
}));
