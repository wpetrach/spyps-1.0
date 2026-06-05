import { defineRouting } from "next-intl/routing";

export const locales = ["en", "de", "es", "fr", "zh", "ru", "pt"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const hreflangMap: Record<Locale, string> = {
  en: "en",
  de: "de",
  es: "es",
  fr: "fr",
  zh: "zh-Hans",
  ru: "ru",
  pt: "pt",
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },
});
