"use client";

import { PROFILE_PATHS } from "@/constants/paths";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { Typography } from "@pegasus/design-system";

import { SidebarMenuItem } from "./layout.styled";

export const ProfileSidebarItems = () => {
  const t = useTranslations("profile.layout");
  const pathname = usePathname();

  const menuItems = [
    {
      href: PROFILE_PATHS.POINTS,
      icon: "/icons/sidebar-points.svg",
      id: "points",
      label: t("menu.points"),
      migrated: true,
    },
    {
      href: PROFILE_PATHS.TRAVEL,
      icon: "/icons/sidebar-travel.svg",
      id: "travel",
      label: t("menu.travel"),
      migrated: false,
    },
    {
      href: PROFILE_PATHS.CAMPAIGNS,
      icon: "/icons/sidebar-campaigns.svg",
      id: "campaigns",
      label: t("menu.campaigns"),
      migrated: false,
    },
    {
      href: PROFILE_PATHS.MEMBERSHIP,
      icon: "/icons/sidebar-settings.svg",
      id: "membership",
      label: t("menu.settings"),
      migrated: false,
    },
  ];

  return (
    <>
      {menuItems.map((item) => {
        const isActive = pathname === item.href;

        if (item.migrated) {
          return (
            <Link
              href={item.href}
              key={item.id}
              style={{ textDecoration: "none" }}
            >
              <SidebarMenuItem active={isActive}>
                <Image
                  alt=""
                  height={24}
                  src={item.icon}
                  style={{ filter: isActive ? "none" : undefined }}
                  width={24}
                />
                <Typography variant="body2">{item.label}</Typography>
              </SidebarMenuItem>
            </Link>
          );
        }

        return (
          <Link
            href={item.href}
            key={item.id}
            style={{ textDecoration: "none" }}
          >
            <SidebarMenuItem active={isActive}>
              <Image
                alt=""
                height={24}
                src={item.icon}
                style={{ filter: isActive ? "none" : undefined }}
                width={24}
              />
              <Typography variant="body2">{item.label}</Typography>
            </SidebarMenuItem>
          </Link>
        );
      })}
    </>
  );
};
