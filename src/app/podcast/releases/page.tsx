import ReleaseAdmin from "@/components/ReleaseAdmin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guest releases | Kontroversia",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function ReleasesAdminPage() {
  return <ReleaseAdmin />;
}
