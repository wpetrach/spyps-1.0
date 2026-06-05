import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hreflangMap, locales, type Locale } from "@/i18n/routing";

const BASE_URL = "https://spyps.com";

export async function buildPageMetadata(
  locale: Locale,
  path = ""
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const normalizedPath = path ? `/${path}` : "";

  const languages = Object.fromEntries(
    locales.map((l) => [hreflangMap[l], `${BASE_URL}/${l}${normalizedPath}`])
  );
  languages["x-default"] = `${BASE_URL}/en${normalizedPath}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${BASE_URL}/${locale}${normalizedPath}`,
      languages,
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale,
      type: "website",
      url: `${BASE_URL}/${locale}${normalizedPath}`,
    },
  };
}
