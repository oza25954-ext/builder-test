import { getRequestConfig } from "next-intl/server";

import { type Locale } from "@pegasus/i18n";

import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // Load common messages from the shared package and potentially app-specific messages
    messages: (await import(`@pegasus/i18n/locales/${locale}.json`)).default,
  };
});
