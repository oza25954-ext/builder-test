"use server";

import { cookies } from "next/headers";

import { defaultLocale, type Locale } from "@pegasus/i18n";

const COOKIE_NAME = "LANGUAGE";

export async function getUserLocale() {
  return (await cookies()).get(COOKIE_NAME)?.value || defaultLocale;
}

export async function setUserLocale(locale: Locale) {
  (await cookies()).set(COOKIE_NAME, locale);
}
