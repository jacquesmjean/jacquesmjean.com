// Kontroversia social accounts. Set live: true once an account exists and is branded,
// and it appears on the podcast page and in the podcast's structured data.
export const PODCAST_SOCIAL: { name: string; url: string; live: boolean }[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/kontroversia/", live: true },
  { name: "YouTube", url: "https://www.youtube.com/@kontroversiashow", live: false },
  { name: "Instagram", url: "https://www.instagram.com/kontroversiashow/", live: false },
  { name: "TikTok", url: "https://www.tiktok.com/@kontroversiashow", live: false },
  { name: "X", url: "https://x.com/kontroversiashow", live: false },
  { name: "Facebook", url: "https://www.facebook.com/kontroversiashow", live: false },
];

export const FOLLOW_LABEL: Record<string, string> = {
  en: "Follow Kontroversia",
  fr: "Suivre Kontroversia",
  ht: "Swiv Kontroversia",
  es: "Sigue a Kontroversia",
  pt: "Siga o Kontroversia",
};
