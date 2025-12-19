import Image from "next/image";

import {
  StyledFooter,
  FooterContainer,
  LogoContainer,
  LinksContainer,
  FooterLink,
  BottomSection,
  Separator,
  IataContainer,
  CopyrightItem,
  IataText,
} from "./Footer.styled";

export const Footer = () => {
  return (
    <StyledFooter as="footer">
      <FooterContainer maxWidth="lg">
        <LogoContainer>
          <Image
            src="/logo-pegasus.svg"
            alt="logo-pegasus"
            width={130}
            height={23}
            className="pegasus-logo"
          />
        </LogoContainer>

        <LinksContainer>
          <FooterLink href="#">Çerez Tercihleri</FooterLink>
          <FooterLink href="#">Genel Kurallar</FooterLink>
          <FooterLink href="#">Gizlilik</FooterLink>
          <FooterLink href="#">Uyumluluk</FooterLink>
          <Separator>|</Separator>
          <FooterLink href="#">Bize Yazın</FooterLink>
        </LinksContainer>

        <BottomSection>
          <CopyrightItem>
            Pegasus Hava Taşımacılığı A.Ş. Tüm Hakları Saklıdır © 2005 - 2023
          </CopyrightItem>

          <Separator>|</Separator>

          <IataContainer>
            <Image src="/iata-logo.png" alt="IATA" width={50} height={32} />
            <IataText variant="body2">Pegasus, IATA Üyesidir.</IataText>
          </IataContainer>
        </BottomSection>
      </FooterContainer>
    </StyledFooter>
  );
};
