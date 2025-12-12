import { Typography } from "@pegasus/design-system";
import Image from "next/image";

import {
  StyledFooter,
  FooterContainer,
  LogoContainer,
  LinksContainer,
  FooterLink,
  BottomSection,
} from "./Footer.styled";

const defaultLinks = [
  { label: "Çerez Tercihleri", href: "#" },
  { label: "Genel Kurallar", href: "#" },
  { label: "Gizlilik", href: "#" },
  { label: "Uyumluluk", href: "#" },
  { label: "Bize Yazın", href: "#" },
];

export const Footer = () => {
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
          {defaultLinks.map((link, index) => (
            <FooterLink key={index} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </LinksContainer>

        <BottomSection>
          <Typography variant="body2" color="inherit">
            Pegasus Hava Taşımacılığı A.Ş. Tüm Hakları Saklıdır © 2005 - 2025
          </Typography>

          <Typography variant="body2" color="inherit">
            Pegasus, IATA Üyesidir.
          </Typography>
        </BottomSection>
      </FooterContainer>
    </StyledFooter>
  );
};
