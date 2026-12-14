import type { Metadata } from "next";
import type { Locale } from "@/i18n/locales";
import { inviteCopy } from "./podcast-invite";

// Private page for invited guests: kept out of search and the sitemap.
export function inviteMetadata(locale: Locale): Metadata {
  return {
    title: inviteCopy[locale].metaTitle,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}
