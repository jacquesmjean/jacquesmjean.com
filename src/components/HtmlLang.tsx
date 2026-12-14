"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isLocale } from "@/i18n/locales";

/** Keeps <html lang> in step with the locale during client-side navigation. */
export default function HtmlLang() {
  const pathname = usePathname();
  useEffect(() => {
    const first = pathname?.split("/")[1] ?? "";
    document.documentElement.lang = isLocale(first) ? first : "en";
  }, [pathname]);
  return null;
}
