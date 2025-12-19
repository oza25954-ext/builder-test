"use client";

import {
  Box,
  Container,
  Link,
  Stack,
  Typography,
  styled,
} from "@pegasus/design-system";

export const StyledFooter = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.text.primary,
  color: theme.palette.text.disabled,
  minHeight: "185px",
  padding: theme.spacing(0, 1.25),
  display: "flex",
  flexDirection: "column",
  marginTop: "auto",
}));

export const FooterContainer = styled(Container)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: 0,
});

export const LogoContainer = styled(Box)(({ theme }) => ({
  alignSelf: "center",
  marginTop: theme.spacing(3.0625), // 24.5px
  "& img": {
    width: "130px",
    height: "23px",
  },
  [theme.breakpoints.down("sm")]: {
    marginTop: theme.spacing(2.425), // 19.4px
    "& img": {
      width: "87px",
      height: "15.3px",
    },
  },
}));

export const LinksContainer = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginTop: theme.spacing(3.4375), // 27.5px
  [theme.breakpoints.down("sm")]: {
    flexFlow: "wrap",
    gap: theme.spacing(2.25, 3.375), // 18px 27px
  },
}));

export const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.disabled,
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: 600,
  "&:hover": {
    color: theme.palette.common.white,
  },
  [theme.breakpoints.up("md")]: {
    "&:not(:first-of-type)": {
      marginLeft: theme.spacing(3.375), // 27px
    },
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "12px",
    fontWeight: 700,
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
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "27px",
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    marginTop: "24px",
  },
}));

export const CopyrightItem = styled(Box)(({ theme }) => ({
  fontSize: "14px",
  fontWeight: 400,
  color: theme.palette.grey[200],
  textAlign: "center",
  [theme.breakpoints.up("md")]: {
    "&:not(:first-of-type)": {
      marginLeft: theme.spacing(2.5), // 20px
    },
  },
  [theme.breakpoints.down("sm")]: {
    "&:first-of-type": {
      width: "196px",
    },
    "&:last-child": {
      margin: theme.spacing(3, 0), // 24px
    },
  },
}));

export const IataContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.down("sm")]: {
    marginLeft: 0,
  },
}));

export const IataText = styled(Typography)(({ theme }) => ({
  marginLeft: "12px",
  color: theme.palette.grey[200],
}));
