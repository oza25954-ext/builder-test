"use client";

import { setUserLocale } from "@/i18n/locale";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import React, { startTransition, useState } from "react";

import {
  alpha,
  Box,
  Menu,
  MenuItem,
  styled,
  Typography,
} from "@pegasus/design-system";
import { type Locale, locales } from "@pegasus/i18n";

const LanguageButton = styled(Box)(({ theme }) => ({
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.1),
  },
  alignItems: "center",
  borderRadius: 0,
  cursor: "pointer",
  display: "flex",
  gap: theme.spacing(1),
  height: "100%",
  padding: theme.spacing(0, 3),
  transition: theme.transitions.create("background-color"),
}));

const ChevronIcon = styled("span")(({ theme }) => ({
  borderLeft: "5px solid transparent",
  borderRight: "5px solid transparent",
  borderTop: `5px solid ${theme.palette.common.white}`,
  height: 0,
  transition: theme.transitions.create("transform"),
  width: 0,
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 8,
    boxShadow: "0px 5px 15px rgba(0,0,0,0.1), 0px 10px 30px rgba(0,0,0,0.05)",
    marginTop: theme.spacing(1),
    minWidth: 180,
  },
}));

const MenuTitle = styled(Typography)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
  color: theme.palette.text.primary,
  fontSize: "0.9rem",
  fontWeight: 700,
  padding: theme.spacing(1.5, 2),
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.04),
  },
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  padding: theme.spacing(1.5, 2),
}));

const FlagContainer = styled(Box)({
  "& img": {
    objectFit: "cover",
  },
  alignItems: "center",
  borderRadius: 2,
  display: "flex",
  height: 18,
  overflow: "hidden",
  position: "relative",
  width: 24,
});

export const LanguageSelector = () => {
  const t = useTranslations("common.header");
  const locale = useLocale();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (newLocale: Locale) => {
    const locale = newLocale as Locale;
    startTransition(() => {
      setUserLocale(locale);
    });
    handleClose();
  };

  const getFlagPath = (loc: string) => `/languages/${loc.toLowerCase()}.svg`;

  return (
    <Box sx={{ height: "100%" }}>
      <LanguageButton onClick={handleClick}>
        <Typography
          sx={{
            color: "common.white",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
          variant="body2"
        >
          {locale}
        </Typography>
        <ChevronIcon
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </LanguageButton>

      <StyledMenu
        anchorEl={anchorEl}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        onClose={handleClose}
        open={open}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
      >
        <MenuTitle>{t("languageSelection")}</MenuTitle>
        {locales.map((loc) => (
          <StyledMenuItem
            key={loc}
            onClick={() => handleLanguageChange(loc)}
            selected={loc === locale}
          >
            <Typography
              sx={{
                fontWeight: loc === locale ? 700 : 500,
                textTransform: "uppercase",
              }}
              variant="body2"
            >
              {loc}
            </Typography>
            {loc !== "ar" ? (
              <FlagContainer>
                <Image alt={loc} fill sizes="24px" src={getFlagPath(loc)} />
              </FlagContainer>
            ) : null}
          </StyledMenuItem>
        ))}
      </StyledMenu>
    </Box>
  );
};
