import { Box, Container } from "@pegasus/design-system";

import {
  StyledAppBar,
  StyledToolbar,
  LogoContainer,
  LogoImage,
  NextBadge,
  RightSection,
} from "./Header.styled";
import { LanguageSelector } from "./LanguageSelector";
import { UserMenu } from "./UserMenu";
import { ImageWithRedirect } from "../ImageWithRedirect";

export const Header = () => {
  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "stretch",
            height: "100%",
          }}
        >
          <LogoContainer>
            <Box sx={{ display: "flex", alignItems: "center" }}>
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
