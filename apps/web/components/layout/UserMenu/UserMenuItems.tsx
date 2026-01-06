import { PROFILE_PATHS } from "@/constants/paths";
import { usePathname } from "@/i18n/routing";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

import { ListItemIcon, ListItemText } from "@pegasus/design-system";

import { StyledMenuItem } from "./UserMenu.styled";

export const UserMenuItems = ({ handleClose }: { handleClose: () => void }) => {
  const pathname = usePathname();
  const t = useTranslations("profile");
  const router = useRouter();

  const menuItems = [
    {
      icon: "/icons/sidebar-points.svg",
      label: t("points.status.title"),
      link: PROFILE_PATHS.POINTS,
    },
    {
      icon: "/icons/sidebar-travel.svg",
      label: t("layout.menu.travel"),
      link: PROFILE_PATHS.TRAVEL,
    },
    {
      icon: "/icons/sidebar-campaigns.svg",
      label: t("layout.menu.campaigns"),
      link: PROFILE_PATHS.CAMPAIGNS,
    },
    {
      icon: "/icons/sidebar-settings.svg",
      label: t("layout.menu.settings"),
      link: PROFILE_PATHS.MEMBERSHIP,
    },
  ];

  const handleItemClick = (path: string) => {
    router.push(path);
    handleClose();
  };

  return menuItems.map((item) => (
    <StyledMenuItem
      active={pathname === item.link}
      key={item.label}
      onClick={() => handleItemClick(item.link)}
    >
      <ListItemIcon>
        <Image alt={item.label} height={24} src={item.icon} width={24} />
      </ListItemIcon>
      <ListItemText primary={item.label} />
    </StyledMenuItem>
  ));
};
