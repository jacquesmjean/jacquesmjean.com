import KontroversiaContent from "@/components/KontroversiaContent";
import { podcastMetadata } from "@/data/podcast-meta";
import { locales, isLocale } from "@/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.filter((l) => l !== "en").map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return podcastMetadata(locale);
}

export default async function LocalePodcastPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return <KontroversiaContent locale={locale} />;
}
