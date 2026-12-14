// The Kontroversia guest release, version-stamped. Changing the wording means a new version.
// Source draft: the "Kontroversia guest release" doc. Keep the two in step.
export const RELEASE_VERSION = "2026-12-14";

export const RELEASE_FUNCTION = "https://fuhpnwlootiuxvrwnfch.supabase.co/functions/v1/kontroversia-release";

export const releaseSummary = [
  "You let Kontroversia record your conversation and publish it, in full or in clips, anywhere the show appears.",
  "You see the episode before it goes out. You can flag factual errors and anything that puts someone at risk.",
  "You can pull out before the episode is published, for any reason.",
  "You can ask to appear without your name, face or city if speaking openly is not safe for you.",
  "You are not paid, and you pay nothing.",
  "You speak for yourself. You do not share anyone else's secrets.",
];

export const releaseTerms: { title: string; body: string }[] = [
  { title: "Parties", body: "This release is between the guest named above (\"you\") and Jacques M. Jean, producer and host of Kontroversia (\"the Producer\"). It covers the recording session or sessions named above (\"the Recording\")." },
  { title: "Permission to record and publish", body: "You allow the Producer to record your voice, image and words, and to edit, publish and distribute the Recording, in whole or in part, in any format and any medium, worldwide, with no time limit. This includes audio, video, written transcripts, short clips for social media, and translations into other languages." },
  { title: "Your name and story", body: "You allow the Producer to use your name, likeness, voice, title, a short biography you approve, and a description of your work to present and promote the episode. This includes the Kontroversia page on jacquesmjean.com, podcast platforms, newsletters and social media." },
  { title: "Editing", body: "The Producer may cut, shorten and reorder the Recording for length and clarity. The Producer will not edit your words to change their meaning." },
  { title: "Your review", body: "Before publication, the Producer will send you the episode or a link to it. You have 5 business days to flag factual errors, or anything that would put you or another person at legal, physical or financial risk. The Producer will correct factual errors and will remove content that creates that kind of risk. Other editorial decisions stay with the Producer. If you do not respond within 5 business days, the episode may be published." },
  { title: "Withdrawal before publication", body: "You may withdraw from the episode at any time before it is published, by email to engage@jacquesmjean.com. The Producer will then not publish the Recording. Once an episode is published, the Producer is not required to remove it, but will consider a removal request made in good faith." },
  { title: "Safety", body: "If speaking openly could put you or your family at risk, you may ask before or during the Recording to appear without your name, face, voice, city or other identifying details. The Producer will honor a request made before publication." },
  { title: "What you say", body: "You confirm that your statements are your own honest views or facts as you understand them. You will not disclose confidential information you are bound to keep, or private information about other people without their permission. You confirm that any photos, documents or other materials you provide are yours to share." },
  { title: "No payment", body: "You will not be paid for the Recording, and you will not pay anything to appear. Your appearance does not mean the Producer endorses you, your company or your products, or that you endorse the Producer or any of the Producer's businesses." },
  { title: "Ownership", body: "The Producer owns the Recording and the episode. You keep all rights to your own ideas, work and business. You may share the published episode and link to it freely." },
  { title: "Age", body: "You confirm you are at least 18 years old." },
  { title: "Law and signature", body: "This release is governed by the laws of the State of Texas. It is the full agreement about the Recording. Your electronic signature below has the same effect as a signature on paper. Translations of this release may be provided; if they differ, the English version controls." },
];

export type ReleaseRecord = {
  id?: string;
  token?: string;
  created_at: string;
  guest_name: string;
  guest_email?: string | null;
  episode: string | null;
  recording_date: string | null;
  recording_place: string | null;
  terms_version: string;
  sent_at?: string | null;
  viewed_at?: string | null;
  signed_at: string | null;
  signed_name: string | null;
  anonymous: boolean | null;
  voided_at: string | null;
};

export function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short",
  });
}
