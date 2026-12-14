import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/locales";
import { podcastCopy } from "./podcast-copy";

const SITE = "https://jacquesmjean.com";
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ht: "ht_HT",
  es: "es_ES",
  pt: "pt_BR",
};

export function podcastUrl(locale: Locale): string {
  return locale === "en" ? `${SITE}/podcast` : `${SITE}/${locale}/podcast`;
}

export function podcastMetadata(locale: Locale): Metadata {
  const c = podcastCopy[locale];
  const image = "/images/podcast/kontroversia-og.jpg";
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: podcastUrl(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, podcastUrl(l)])),
        "x-default": podcastUrl("en"),
      },
    },
    openGraph: {
      title: "Kontroversia",
      description: c.ogDescription,
      url: podcastUrl(locale),
      locale: OG_LOCALE[locale],
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: c.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Kontroversia",
      description: c.ogDescription,
      images: [image],
    },
  };
}
