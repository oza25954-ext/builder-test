import { useTranslations } from "next-intl";
import Image from "next/image";

import {
  BottomSection,
  CopyrightItem,
  FooterContainer,
  FooterLink,
  IataContainer,
  IataText,
  LinksContainer,
  LogoContainer,
  Separator,
  StyledFooter,
} from "./Footer.styled";

export const Footer = () => {
  const t = useTranslations("common.footer");

  return (
    <StyledFooter as="footer">
      <FooterContainer maxWidth="lg">
        <LogoContainer>
          <Image
            alt="logo-pegasus"
            className="pegasus-logo"
            height={23}
            src="/logo-pegasus.svg"
            width={130}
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
            <Image alt="IATA" height={32} src="/iata-logo.png" width={50} />
            <IataText variant="body2">{t("iataMember")}</IataText>
          </IataContainer>
        </BottomSection>
      </FooterContainer>
    </StyledFooter>
  );
};
