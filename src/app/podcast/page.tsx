import KontroversiaContent from "@/components/KontroversiaContent";
import { podcastMetadata } from "@/data/podcast-meta";

export const metadata = podcastMetadata("en");

export default function PodcastPage() {
  return <KontroversiaContent locale="en" />;
}
