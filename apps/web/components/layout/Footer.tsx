import Image from "next/image";
import { useTranslations } from "next-intl";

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
  const t = useTranslations("common.footer");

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
          <FooterLink href="#">{t("cookies")}</FooterLink>
          <FooterLink href="#">{t("generalRules")}</FooterLink>
          <FooterLink href="#">{t("privacy")}</FooterLink>
          <FooterLink href="#">{t("compatibility")}</FooterLink>
          <Separator>|</Separator>
          <FooterLink href="#">{t("contactUs")}</FooterLink>
        </LinksContainer>

        <BottomSection>
          <CopyrightItem>{t("copyright")}</CopyrightItem>

          <Separator>|</Separator>

          <IataContainer>
            <Image src="/iata-logo.png" alt="IATA" width={50} height={32} />
            <IataText variant="body2">{t("iataMember")}</IataText>
          </IataContainer>
        </BottomSection>
      </FooterContainer>
    </StyledFooter>
  );
};
