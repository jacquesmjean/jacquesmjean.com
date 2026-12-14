import LegalPage from "@/components/LegalPage";
import { terms } from "@/data/legal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${terms.title} | Jacques M. Jean`,
  description: terms.metaDescription,
  alternates: { canonical: "https://jacquesmjean.com/terms" },
};

export default function Page() {
  return <LegalPage doc={terms} />;
}
