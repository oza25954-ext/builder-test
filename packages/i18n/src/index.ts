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

// eslint-disable-next-line @typescript-eslint/consistent-type-imports
export type Messages = typeof import("./locales/tr.json");

export { getUserLocale, setUserLocale } from "./locale";
export { default as getRequestConfig } from "./request";
