import Image from "next/image";

import {
  AppBar,
  Toolbar,
  Box,
  Select,
  MenuItem,
  Button,
  Link,
  styled,
} from "@pegasus/design-system";

export type HeaderProps = {
  logo?: React.ReactNode;
  logoUrl?: string;
  onLogoClick?: () => void;
  onLanguageChange?: (language: string) => void;
  onCurrencyChange?: (currency: string) => void;
  onLoginClick?: () => void;
  languages?: { code: string; label: string }[];
  currencies?: { code: string; label: string }[];
  currentLanguage?: string;
  currentCurrency?: string;
  loginLabel?: string;
  loyaltyProgramLabel?: string;
  showLoyaltyProgram?: boolean;
};

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: "none",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1, 2),
  minHeight: "64px !important",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

const LogoContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 8,
  cursor: "pointer",
});

const LogoImage = styled(Box)({
  display: "flex",
  alignItems: "center",
  height: 24,
  "& > span": {
    display: "flex",
    alignItems: "center",
    height: "100%",
  },
  "& img": {
    height: "100%",
    width: "auto",
  },
});

const NextBadge = styled(Box)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(0.25, 0.75),
  backgroundColor: theme.palette.mode === "dark" ? "#000000" : "#000000",
  color: "#ffffff",
  borderRadius: "4px",
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.5px",
  marginLeft: theme.spacing(0.5),
  lineHeight: 1,
  height: "18px",
}));

const RightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
  },
}));

const StyledSelect = styled(Select)(() => ({}));

const LoyaltyButton = styled(Button)(() => ({}));

export const Header = ({
  logoUrl,
  onLogoClick,
  onLanguageChange,
  onCurrencyChange,
  onLoginClick,
  languages = [
    { code: "TR", label: "TR" },
    { code: "EN", label: "EN" },
  ],
  currencies = [
    { code: "TL", label: "TL" },
    { code: "USD", label: "USD" },
    { code: "EUR", label: "EUR" },
  ],
  currentLanguage = "TR",
  currentCurrency = "TL",
  loginLabel = "Üye Girişi",
  loyaltyProgramLabel = "BOLBOL",
  showLoyaltyProgram = true,
}: HeaderProps) => {
  const handleLanguageChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | (Event & { target: { value: unknown; name: string } }),
  ) => {
    const value = (event.target as { value: string }).value;
    onLanguageChange?.(value);
  };

  const handleCurrencyChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | (Event & { target: { value: unknown; name: string } }),
  ) => {
    const value = (event.target as { value: string }).value;
    onCurrencyChange?.(value);
  };

  const renderLogo = () => {
    const logoElement = (
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <LogoImage onClick={onLogoClick}>
          <Image
            src="/logo-pegasus.svg"
            alt="Pegasus Airlines"
            width={130}
            height={24}
            style={{ height: "24px", width: "130px", objectFit: "contain" }}
          />
        </LogoImage>
        <NextBadge>Next</NextBadge>
      </Box>
    );

    // If logoUrl is provided, wrap with Link, otherwise use onClick handler
    if (logoUrl) {
      return (
        <Link
          href={logoUrl}
          style={{ textDecoration: "none", display: "flex" }}
        >
          {logoElement}
        </Link>
      );
    }

    return logoElement;
  };

  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <LogoContainer onClick={!logoUrl ? onLogoClick : undefined}>
          {renderLogo()}
        </LogoContainer>

        <RightSection>
          {showLoyaltyProgram && (
            <LoyaltyButton
              onClick={onLoginClick}
              color="secondary"
              variant="contained"
            >
              {loyaltyProgramLabel} {loginLabel}
            </LoyaltyButton>
          )}

          <StyledSelect
            value={currentLanguage}
            onChange={handleLanguageChange}
            size="small"
          >
            {languages.map((lang) => (
              <MenuItem key={lang.code} value={lang.code}>
                {lang.label}
              </MenuItem>
            ))}
          </StyledSelect>

          <StyledSelect
            value={currentCurrency}
            onChange={handleCurrencyChange}
            size="small"
          >
            {currencies.map((curr) => (
              <MenuItem key={curr.code} value={curr.code}>
                {curr.label}
              </MenuItem>
            ))}
          </StyledSelect>
        </RightSection>
      </StyledToolbar>
    </StyledAppBar>
  );
};
