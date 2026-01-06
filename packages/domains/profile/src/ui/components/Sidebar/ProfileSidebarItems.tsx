"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Typography } from "@pegasus/design-system";

import { SidebarMenuItem } from "../../layout/ProfileLayout.styled";

type ProfileSidebarItemsProps = {
  paths: {
    CAMPAIGNS: string;
    MEMBERSHIP: string;
    POINTS: string;
    TRAVEL: string;
  };
};

export const ProfileSidebarItems = ({ paths }: ProfileSidebarItemsProps) => {
  const t = useTranslations("profile.layout");
  const pathname = usePathname();

  const menuItems = [
    {
      href: paths.POINTS,
      icon: "/icons/sidebar-points.svg",
      id: "points",
      label: t("menu.points"),
      migrated: true,
    },
    {
      href: paths.TRAVEL,
      icon: "/icons/sidebar-travel.svg",
      id: "travel",
      label: t("menu.travel"),
      migrated: false,
    },
    {
      href: paths.CAMPAIGNS,
      icon: "/icons/sidebar-campaigns.svg",
      id: "campaigns",
      label: t("menu.campaigns"),
      migrated: false,
    },
    {
      href: paths.MEMBERSHIP,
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
