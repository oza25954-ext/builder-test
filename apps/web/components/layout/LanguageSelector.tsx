"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "../../i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import {
  Box,
  Typography,
  Menu,
  MenuItem,
  styled,
  alpha,
} from "@pegasus/design-system";
import { Locale, locales } from "@pegasus/i18n";

const LanguageButton = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  cursor: "pointer",
  padding: theme.spacing(0.5, 1),
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create("background-color"),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.1),
  },
}));

const ChevronIcon = styled("span")(({ theme }) => ({
  width: 0,
  height: 0,
  borderLeft: "5px solid transparent",
  borderRight: "5px solid transparent",
  borderTop: `5px solid ${theme.palette.common.white}`,
  transition: theme.transitions.create("transform"),
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 8,
    marginTop: theme.spacing(1),
    minWidth: 180,
    boxShadow: "0px 5px 15px rgba(0,0,0,0.1), 0px 10px 30px rgba(0,0,0,0.05)",
  },
}));

const MenuTitle = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  fontWeight: 700,
  fontSize: "0.9rem",
  color: theme.palette.text.primary,
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1.5, 2),
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.04),
  },
}));

const FlagContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: 24,
  height: 18,
  position: "relative",
  overflow: "hidden",
  borderRadius: 2,
  "& img": {
    objectFit: "cover",
  },
});

export const LanguageSelector = () => {
  const locale = useLocale() as Locale;
  const t = useTranslations("common.header");
  const router = useRouter();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (newLocale: Locale) => {
    router.push(pathname, { locale: newLocale });
    handleClose();
  };

  const getFlagPath = (loc: string) => `/languages/${loc.toLowerCase()}.svg`;

  return (
    <Box>
      <LanguageButton onClick={handleClick}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            color: "common.white",
            textTransform: "uppercase",
          }}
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
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuTitle>{t("languageSelection")}</MenuTitle>
        {locales.map((loc) => (
          <StyledMenuItem
            key={loc}
            onClick={() => handleLanguageChange(loc)}
            selected={loc === locale}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: loc === locale ? 700 : 500,
                textTransform: "uppercase",
              }}
            >
              {loc}
            </Typography>
            {loc !== "ar" && (
              <FlagContainer>
                <Image src={getFlagPath(loc)} alt={loc} fill sizes="24px" />
              </FlagContainer>
            )}
          </StyledMenuItem>
        ))}
      </StyledMenu>
    </Box>
  );
};
