import { ImageWithRedirect } from "@/components/layout/Header/ImageWithRedirect";

import { Box, Container } from "@pegasus/design-system";

import { LanguageSelector } from "../LanguageSelector";
import { UserMenu } from "../UserMenu";

import {
  LogoContainer,
  LogoImage,
  NextBadge,
  RightSection,
  StyledAppBar,
  StyledToolbar,
} from "./Header.styled";

export const Header = () => {
  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <Container
          maxWidth="lg"
          sx={{
            alignItems: "stretch",
            display: "flex",
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <LogoContainer>
            <Box sx={{ alignItems: "center", display: "flex" }}>
              <LogoImage>
                <ImageWithRedirect />
              </LogoImage>
              <NextBadge>Next</NextBadge>
            </Box>
          </LogoContainer>

          <RightSection>
            <UserMenu />
            <LanguageSelector />
          </RightSection>
        </Container>
      </StyledToolbar>
    </StyledAppBar>
  );
};
