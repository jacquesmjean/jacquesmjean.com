export type LegalDoc = {
  slug: "privacy" | "terms";
  title: string;
  metaDescription: string;
  effective: string;
  lead: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[]; table?: { head: string[]; rows: string[][] } }[];
};

const CONTACT = "engage@jacquesmjean.com";

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  metaDescription:
    "What jacquesmjean.com collects, why, who processes it, how long it is kept, and how to see, correct or delete your information.",
  effective: "December 14, 2026",
  lead:
    "I collect only what I need to answer you, schedule a conversation, or send you my writing. I do not sell your information, and I do not use it for advertising.",
  sections: [
    {
      heading: "Who is responsible",
      paragraphs: [
        `jacquesmjean.com is the personal website of Jacques M. Jean, based in Dallas, Texas, United States. It includes the Perspectives essays, the Kontroversia podcast pages, and the speaking pages. For any privacy question or request, write to ${CONTACT}.`,
      ],
    },
    {
      heading: "What I collect, and why",
      table: {
        head: ["Where", "What you give", "Why"],
        rows: [
          ["Newsletter signup", "Email address, language, the page you signed up on", "To email you new writing"],
          ["Responses to essays", "Name, role, optional email, your response, whether you allow publication", "To read your response, reply if you ask, and publish it only if you allow it"],
          ["Speaking requests", "Name, email, organization, role, event details, date, location, format, audience size, topic, budget range, message", "To answer your request and plan the event"],
          ["Kontroversia stories and nominations", "Your name and email, the guest's name, city, role, the story and its context, a link, interview language", "To consider the story for an episode and reply"],
          ["Kontroversia recording times", "Name, email, optional phone or WhatsApp, time zone, format, city, preferred times, topic, notes, your acceptance of the guest release", "To schedule and record your episode"],
          ["Kontroversia guest release", "Name, the name you sign with, your anonymity choice, the date and time you signed, and the IP address and browser you signed from", "To keep a reliable record of your consent"],
          ["Site analytics", "Page views, referring site, country, device type and page speed, counted without cookies and without identifying you", "To see which pages are read and keep the site fast"],
        ],
      },
      paragraphs: [
        "Forms on the site are optional. If you write to me by email, I keep that email like any other correspondence.",
      ],
    },
    {
      heading: "Who processes it for me",
      paragraphs: ["I use a small number of service providers to run the site. They process information only to provide their service to me."],
      bullets: [
        "Vercel hosts the website and provides the cookieless analytics.",
        "Supabase stores the form submissions and signed releases in a secured database.",
        "Resend delivers the newsletter and the notification emails I receive about your submissions.",
        "GitHub runs the scheduled job that sends me those notifications.",
        "Google Fonts serves the typefaces, so your browser connects to Google to load them.",
        "If you subscribe on Substack, Substack handles that subscription under its own privacy policy.",
      ],
    },
    {
      heading: "Where it is stored",
      paragraphs: [
        "These providers store data in the United States. If you write from another country, your information is transferred to and processed in the United States.",
      ],
    },
    {
      heading: "What I never do",
      bullets: [
        "I do not sell or rent your information.",
        "I do not use it for advertising or share it with advertisers.",
        "I do not publish a response, story or interview without your permission.",
        "I do not add you to the newsletter because you sent a form. You join it only by subscribing.",
      ],
    },
    {
      heading: "How long I keep it",
      bullets: [
        "Newsletter: until you unsubscribe. Every email has a way out.",
        "Speaking requests, stories, nominations and scheduling details: up to three years, then deleted, unless they become an ongoing conversation.",
        "Signed guest releases: for as long as the episode is published, plus three years.",
        "Analytics: kept only as anonymous totals.",
      ],
    },
    {
      heading: "Your choices and rights",
      paragraphs: [
        `You can ask to see the information I hold about you, correct it, or delete it. Write to ${CONTACT} and I will answer within 30 days. Depending on where you live, laws such as the GDPR in Europe, the LGPD in Brazil, or state laws in the United States may give you further rights, and I honor them.`,
        "Deleting a signed guest release is limited while the episode it covers is published, because the release is the record of your consent. You can still withdraw from an episode before it is published, as the release explains.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "The site does not use advertising or tracking cookies. A private page I use to manage guest releases remembers my own login on my device. Nothing else is stored in your browser beyond what a page needs to work.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "Forms send information over an encrypted connection. The database refuses public reading: visitors can submit a form but cannot see anyone's submissions. No system is perfect, and I will tell affected people promptly if a breach ever involves their information.",
      ],
    },
    {
      heading: "Age",
      paragraphs: [
        "The forms on this site are meant for adults. I do not knowingly collect information from anyone under 18. Kontroversia guests must be at least 18.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "If this policy changes, the new version will be posted here with a new effective date. Significant changes will be noted in the newsletter.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  metaDescription:
    "The terms for using jacquesmjean.com: who owns the writing and images, how to quote it, what the content is and is not, and the rules for what you submit.",
  effective: "December 14, 2026",
  lead:
    "Read, share and argue with what you find here. Quote it with a link. Do not pass it off as your own, and do not treat it as professional advice.",
  sections: [
    {
      heading: "Agreement",
      paragraphs: [
        "These terms apply to jacquesmjean.com and its pages, including Perspectives, Kontroversia and Speaking. By using the site, you agree to them. If you do not agree, please do not use the site.",
      ],
    },
    {
      heading: "Who owns the content",
      paragraphs: [
        "The essays, translations, podcast pages, audio, video, illustrations and design on this site belong to Jacques M. Jean unless a credit says otherwise. Photos and quotes from others remain the property of their owners. Some illustrations are created with AI tools and are labeled as illustrations.",
      ],
    },
    {
      heading: "How you may use it",
      bullets: [
        "Share links to any page freely.",
        "Quote short passages with credit to Jacques M. Jean and a link to the original page.",
        "Do not republish whole essays, translations, images or episodes without written permission. Ask at engage@jacquesmjean.com.",
        "Do not remove credits, or present the content as yours or as an official statement of anyone else.",
      ],
    },
    {
      heading: "Opinion, not advice",
      paragraphs: [
        "The writing and conversations on this site are personal views and reporting. They are not legal, financial, investment, tax, medical or security advice. Decisions you make should rest on your own judgment and qualified advisers.",
        "Views expressed are Jacques M. Jean's own and do not represent any company, board, council or organization he works with, unless that is stated. Guests on Kontroversia speak for themselves.",
      ],
    },
    {
      heading: "What you send",
      paragraphs: [
        "When you submit a response, a story, a nomination or a request, you confirm that it is accurate as far as you know and that you have the right to share it. Do not send other people's private information without their permission.",
        "A response is published only if you tick the box allowing it. If you do, you allow it to be shown on the site with your name and role, and edited lightly for length, without changing its meaning. Responses that are abusive, unlawful or off topic are not published.",
        "Kontroversia guests are covered by the guest release they accept or sign, which takes precedence over these terms for their episode.",
      ],
    },
    {
      heading: "Fair use of the site",
      bullets: [
        "Do not try to break, overload or gain unauthorized access to the site or its database.",
        "Do not use the forms to send spam, advertising or automated submissions.",
        "Automated reading of the site, including by search engines and AI assistants, is welcome when it follows robots.txt and does not burden the site.",
      ],
    },
    {
      heading: "Links to other sites",
      paragraphs: [
        "The site links to other websites, including TechFides, Levoila, YourLifeInSeconds and Essential Goody, and to sources. Those sites have their own terms and policies, and I am not responsible for them.",
      ],
    },
    {
      heading: "No warranties",
      paragraphs: [
        "The site and its content are provided as they are. I work to keep facts accurate and sourced, and correct errors when they are found, but I do not guarantee that everything is complete, current or error free.",
      ],
    },
    {
      heading: "Limit of liability",
      paragraphs: [
        "To the extent the law allows, Jacques M. Jean is not liable for indirect or consequential losses arising from use of the site or reliance on its content.",
      ],
    },
    {
      heading: "Law",
      paragraphs: [
        "These terms are governed by the laws of the State of Texas, United States. Any dispute will be handled in the courts of Dallas County, Texas, unless the law where you live requires otherwise.",
      ],
    },
    {
      heading: "Changes and contact",
      paragraphs: [
        `These terms may be updated. The current version is always on this page, with its effective date. Questions: ${CONTACT}.`,
      ],
    },
  ],
};
