import ReleaseSign from "@/components/ReleaseSign";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontroversia Guest Release",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function ReleasePage() {
  return <ReleaseSign />;
}
