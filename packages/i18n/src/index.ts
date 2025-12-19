export type Locale = "tr" | "en" | "fr" | "de" | "it" | "es" | "ru" | "ar";
export const locales: Locale[] = [
  "tr",
  "en",
  "fr",
  "de",
  "it",
  "es",
  "ru",
  "ar",
];
export const defaultLocale: Locale = "tr";

export type Messages = typeof import("./locales/tr.json");
