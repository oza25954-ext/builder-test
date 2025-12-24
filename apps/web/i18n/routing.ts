import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "@pegasus/i18n";

export const routing = defineRouting({
  defaultLocale,
  localePrefix: "never",
  locales,
});

export const { getPathname, Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
