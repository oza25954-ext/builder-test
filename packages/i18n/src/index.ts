export type Locale = "ar" | "de" | "en" | "es" | "fr" | "it" | "ru" | "tr";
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
