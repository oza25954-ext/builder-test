import { Box } from "@pegasus/design-system";

import {
  StyledAppBar,
  StyledToolbar,
  LogoContainer,
  LogoImage,
  NextBadge,
  RightSection,
} from "./Header.styled";
import { LanguageSelector } from "./LanguageSelector";
import { ImageWithRedirect } from "../ImageWithRedirect";

export const Header = () => {
  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <LogoContainer>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <LogoImage>
              <ImageWithRedirect />
            </LogoImage>
            <NextBadge>Next</NextBadge>
          </Box>
        </LogoContainer>

        <RightSection>
          <LanguageSelector />
        </RightSection>
      </StyledToolbar>
    </StyledAppBar>
  );
};
