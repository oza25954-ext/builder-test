"use client";

import {
  useLanguage,
  useCurrency,
  useUIStore,
  type Language,
  type Currency,
} from "@pegasus/state";
import { Header } from "@pegasus/design-system";

interface HeaderWithStateProps {
  logoUrl?: string;
  onLogoClick?: () => void;
  onLoginClick?: () => void;
  loginLabel?: string;
  loyaltyProgramLabel?: string;
  showLoyaltyProgram?: boolean;
}

export function HeaderWithState({
  logoUrl,
  onLogoClick,
  onLoginClick,
  loginLabel,
  loyaltyProgramLabel,
  showLoyaltyProgram,
}: HeaderWithStateProps) {
  const language = useLanguage();
  const currency = useCurrency();
  const { setLanguage, setCurrency } = useUIStore();

  // Convert state language ("tr" | "en") to header format ("TR" | "EN")
  const currentLanguage = language.toUpperCase() as "TR" | "EN";

  // Convert state currency to header format (TRY -> TL, others stay same)
  const currentCurrency = currency === "TRY" ? "TL" : currency;

  const handleLanguageChange = (value: string) => {
    setLanguage(value.toLowerCase() as Language);
  };

  const handleCurrencyChange = (value: string) => {
    setCurrency((value === "TL" ? "TRY" : value) as Currency);
  };

  return (
    <Header
      logoUrl={logoUrl}
      onLogoClick={onLogoClick}
      onLanguageChange={handleLanguageChange}
      onCurrencyChange={handleCurrencyChange}
      onLoginClick={onLoginClick}
      currentLanguage={currentLanguage}
      currentCurrency={currentCurrency}
      loginLabel={loginLabel}
      loyaltyProgramLabel={loyaltyProgramLabel}
      showLoyaltyProgram={showLoyaltyProgram}
      languages={[
        { code: "TR", label: "TR" },
        { code: "EN", label: "EN" },
      ]}
      currencies={[
        { code: "TL", label: "TL" },
        { code: "USD", label: "USD" },
        { code: "EUR", label: "EUR" },
      ]}
    />
  );
}
