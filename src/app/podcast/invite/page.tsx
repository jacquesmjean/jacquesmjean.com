import KontroversiaInvite from "@/components/KontroversiaInvite";
import { inviteMetadata } from "@/data/invite-meta";

export const metadata = inviteMetadata("en");

export default function InvitePage() {
  return <KontroversiaInvite locale="en" />;
}
