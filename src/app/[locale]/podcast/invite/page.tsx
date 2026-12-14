import KontroversiaInvite from "@/components/KontroversiaInvite";
import { inviteMetadata } from "@/data/invite-meta";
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
  return inviteMetadata(locale);
}

export default async function LocaleInvitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return <KontroversiaInvite locale={locale} />;
}
