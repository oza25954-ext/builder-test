"use client";

import {
  Box,
  Container,
  Typography,
  Link,
  Stack,
  styled,
} from "@pegasus/design-system";
import Image from "next/image";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterProps = {
  links?: FooterLink[];
  copyrightText?: string;
  iataText?: string;
  showIata?: boolean;
};

const StyledFooter = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[900],
  color: theme.palette.grey[300],
  padding: theme.spacing(4, 0),
  marginTop: "auto",
}));

const FooterContainer = styled(Container)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(2),
  },
}));

const LogoContainer = styled(Box)({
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

const LinksContainer = styled(Stack)(({ theme }) => ({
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

const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.grey[300],
  textDecoration: "none",
  fontSize: "0.875rem",
  "&:hover": {
    color: theme.palette.grey[100],
    textDecoration: "underline",
  },
}));

const BottomSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  gap: theme.spacing(1),
  paddingTop: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.grey[800]}`,
  textAlign: "center",
}));

const defaultLinks: FooterLink[] = [
  { label: "Çerez Tercihleri", href: "#" },
  { label: "Genel Kurallar", href: "#" },
  { label: "Gizlilik", href: "#" },
  { label: "Uyumluluk", href: "#" },
  { label: "Bize Yazın", href: "#" },
];

export const Footer = ({
  links = defaultLinks,
  copyrightText = "Pegasus Hava Taşımacılığı A.Ş. Tüm Hakları Saklıdır © 2005 - 2025",
  iataText = "Pegasus, IATA Üyesidir.",
  showIata = true,
}: FooterProps) => {
  return (
    <StyledFooter as="footer">
      <FooterContainer maxWidth="lg">
        <LogoContainer>
          <Image
            src="/logo-pegasus.svg"
            alt="Pegasus Airlines"
            width={130}
            height={24}
            style={{ height: "24px", width: "130px" }}
          />
        </LogoContainer>

        <LinksContainer>
          {links.map((link, index) => (
            <FooterLink key={index} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </LinksContainer>

        <BottomSection>
          <Typography variant="body2" color="inherit">
            {copyrightText}
          </Typography>
          {showIata && (
            <Typography variant="body2" color="inherit">
              {iataText}
            </Typography>
          )}
        </BottomSection>
      </FooterContainer>
    </StyledFooter>
  );
};
