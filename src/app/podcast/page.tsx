import KontroversiaContent from "@/components/KontroversiaContent";
import type { Metadata } from "next";

const URL = "https://jacquesmjean.com/podcast";
const TITLE = "Kontroversia | A Podcast by Jacques M. Jean";
const DESCRIPTION =
  "The conversations the world is not having. Business, power, technology, and the diaspora, a global show recorded on the road with the change makers the world does not see. First episodes in 2027.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "Kontroversia",
    description: "The conversations the world is not having. A global podcast by Jacques M. Jean.",
    url: URL,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/podcast/kontroversia-og.jpg", width: 1200, height: 630, alt: "Kontroversia, a podcast by Jacques M. Jean" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontroversia",
    description: "The conversations the world is not having. A global podcast by Jacques M. Jean.",
    images: ["/images/podcast/kontroversia-og.jpg"],
  },
};

export default function PodcastPage() {
  return <KontroversiaContent />;
}
