import LegalPage from "@/components/LegalPage";
import { privacy } from "@/data/legal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${privacy.title} | Jacques M. Jean`,
  description: privacy.metaDescription,
  alternates: { canonical: "https://jacquesmjean.com/privacy" },
};

export default function Page() {
  return <LegalPage doc={privacy} />;
}
