import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { getMessages, locales, type Locale } from "@/i18n";
import { podcastCopy } from "@/data/podcast-copy";
import { guestCopy } from "@/data/podcast-guest";
import { PODCAST_SOCIAL, FOLLOW_LABEL } from "@/data/podcast-social";
import GuestForm from "@/components/GuestForm";

const SITE = "https://jacquesmjean.com";

// Where the show records. Shown as a slow moving band under the hero.
export const CITIES = [
  "Dallas", "Houston", "Mexico City", "Guadalajara", "San Salvador", "Port-au-Prince",
  "São Paulo", "Buenos Aires", "London", "Paris", "Prague", "Lagos", "Libreville",
  "Nairobi", "Beijing",
];

// Essays, and which languages each one has been translated into.
const essays = [
  { slug: "the-only-army-that-came-haiti-bukele", langs: ["fr", "ht", "es"] },
  { slug: "how-three-signed-deals-slipped-away-gabon-huawei", langs: ["fr"] },
  { slug: "what-if-intelligence-is-the-new-currency-in-time", langs: ["fr"] },
  { slug: "most-valuable-man-in-america-had-no-security-detail", langs: ["fr", "ht", "es", "pt"] },
];

export function podcastPath(locale: Locale): string {
  return locale === "en" ? "/podcast/" : `/${locale}/podcast/`;
}

export default function KontroversiaContent({ locale = "en" }: { locale?: Locale }) {
  const m = getMessages(locale);
  const c = podcastCopy[locale];
  const g = guestCopy[locale];
  const en = podcastCopy.en;
  const PAGE = `${SITE}${podcastPath(locale).replace(/\/$/, "")}`;
  const NOMINATE = "#story";
  const base = locale === "en" ? "" : `/${locale}`;
  const alternates = Object.fromEntries(locales.map((l) => [l, podcastPath(l)]));
  const essayLinks = essays.map((e, i) => {
    const translated = locale !== "en" && e.langs.includes(locale);
    return {
      href: `${translated ? base : ""}/perspectives/${e.slug}/`,
      tag: c.essayTags[i],
      title: translated || locale === "en" ? c.essayTitles[i] : en.essayTitles[i],
    };
  });
  const family = [
    { label: m.nav.perspectives, href: `${base}/perspectives/`, external: false },
    { label: "TechFides", href: "https://techfides.com", external: true },
    { label: "Levoila", href: "https://levoila.org", external: true },
    { label: "YourLifeInSeconds", href: "https://yourlifeinseconds.com", external: true },
    { label: "Essential Goody", href: "https://essentialgoody.com", external: true },
  ];

  const social = PODCAST_SOCIAL.filter((x) => x.live);

  const series = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${PAGE}#series`,
    name: "Kontroversia",
    alternateName: "Kontroversia with Jacques M. Jean",
    description: c.seriesDescription,
    url: PAGE,
    inLanguage: locale,
    image: `${SITE}/images/podcast/kontroversia-og.jpg`,
    author: { "@id": `${SITE}/#jacques` },
    publisher: { "@id": `${SITE}/#jacques` },
    sameAs: ["https://kontroversia.com", ...social.map((x) => x.url)],
  };

  return (
    <main id="main" lang={locale} className="min-h-screen bg-[#070E1A] text-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(series) }}
      />
      <Nav locale={locale} messages={m.nav} alternates={alternates} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src="/images/podcast/kontroversia-studio.jpg"
          alt={c.heroAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070E1A]/85 via-[#070E1A]/55 to-[#070E1A]" />
        <div className="mx-auto max-w-6xl px-6 pb-28 pt-24 md:pb-40 md:pt-32">
          <img
            src="/images/podcast/brand/kontroversia-mark.svg"
            alt=""
            aria-hidden="true"
            className="mb-8 h-14 w-auto md:h-20"
          />
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            {c.eyebrow}
          </div>
          <h1 className="mt-6 font-display text-[2.1rem] font-semibold uppercase leading-none tracking-[0.08em] text-paper sm:text-6xl md:text-8xl md:tracking-[0.16em]">
            Kontroversia
          </h1>
          <div className="mt-6 h-px w-24 bg-accent-soft/70" />
          <p className="mt-6 max-w-2xl font-display text-2xl font-medium leading-snug text-paper md:text-4xl">
            {c.tagline}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">
            {c.intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#listen"
              className="rounded-md bg-accent-soft px-6 py-3 text-sm font-semibold text-[#070E1A] transition-colors hover:bg-paper"
            >
              {c.ctaListen}
            </a>
            <a
              href={NOMINATE}
              className="rounded-md border border-paper/30 px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-accent-soft hover:text-accent-soft"
            >
              {g.navLabel}
            </a>
            <span className="text-xs uppercase tracking-[0.2em] text-paper/50">
              {c.launch}
            </span>
          </div>
        </div>
      </section>

      {/* Cities band */}
      <section aria-label="Cities" className="kv-ticker relative overflow-hidden border-y border-accent-soft/20 bg-[#050B15] py-5">
        <ul className="sr-only">
          {CITIES.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
        <div aria-hidden="true" className="kv-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {CITIES.map((city) => (
                <span key={`${copy}-${city}`} className="flex items-center whitespace-nowrap font-display text-sm font-medium uppercase tracking-[0.3em] text-accent-soft/85 md:text-base">
                  <span className="px-6 md:px-8">{city}</span>
                  <span className="text-accent-soft/40">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050B15] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050B15] to-transparent md:w-32" />
      </section>

      {/* Why */}
      <section id="why" className="border-t border-paper/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-32">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              {c.whyEyebrow}
            </div>
            <blockquote className="mt-6 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
              {c.whyQuote}
            </blockquote>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-paper/75">
            {c.why.map((para, i) => (
              <p key={i} className={i === c.why.length - 1 ? "text-paper" : undefined}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Four rooms */}
      <section id="topics" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            {c.roomsEyebrow}
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            {c.roomsTitle}
          </h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-paper/10 bg-paper/10 sm:grid-cols-2">
            {c.rooms.map((r, i) => (
              <div key={r.title} className="bg-[#0B1526] p-8 md:p-10">
                <div className="font-display text-sm tracking-[0.2em] text-accent-soft">
                  {`0${i + 1}`}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-[0.12em] text-paper md:text-3xl">
                  {r.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-paper/70">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* On the road */}
      <section id="road" className="border-t border-paper/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:py-32">
          <img
            src="/images/podcast/kontroversia-road.jpg"
            alt={c.roadAlt}
            className="w-full rounded-lg object-cover shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
            loading="lazy"
          />
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              {c.roadEyebrow}
            </div>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
              {c.roadTitle}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-paper/75">{c.road[0]}</p>
            <p className="mt-4 text-lg leading-relaxed text-paper/75">{c.road[1]}</p>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            {c.rulesEyebrow}
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            {c.rulesTitle}
          </h2>
          <ol className="mt-14 grid gap-8 md:grid-cols-2">
            {c.rules.map((rule, i) => (
              <li key={rule} className="flex gap-6 border-t border-paper/15 pt-6">
                <span className="font-display text-3xl font-medium text-accent-soft">
                  {i + 1}
                </span>
                <span className="font-display text-xl leading-snug text-paper md:text-2xl">
                  {rule}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tell your story */}
      <section id="story" className="scroll-mt-20 border-t border-paper/10">
        <div className="mx-auto grid max-w-6xl items-start gap-14 px-6 py-24 lg:grid-cols-[0.85fr_1.35fr] lg:gap-20 md:py-32">
          <div className="lg:sticky lg:top-28">
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              {g.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
              {g.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-paper/75">{g.intro}</p>
            <ul className="mt-10 space-y-6">
              {g.lookFor.map((item) => (
                <li key={item.title} className="border-t border-paper/15 pt-5">
                  <div className="font-display text-xl text-paper">{item.title}</div>
                  <p className="mt-1 text-base text-paper/65">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <GuestForm locale={locale} source={podcastPath(locale)} />
          </div>
        </div>
      </section>

      {/* Essays */}
      <section id="read" className="border-t border-paper/10">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            {c.readEyebrow}
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            {c.readTitle}
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {essayLinks.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className="group rounded-lg border border-paper/10 p-7 transition-colors hover:border-accent-soft/60 hover:bg-paper/[0.03]"
              >
                <div className="text-[11px] uppercase tracking-[0.25em] text-accent-soft">
                  {e.tag}
                </div>
                <div className="mt-3 font-display text-xl font-medium leading-snug text-paper group-hover:text-accent-soft md:text-2xl">
                  {e.title}
                </div>
                <div className="mt-5 text-sm text-paper/50">{c.readMore}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Listen */}
      <section id="listen" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            {c.listenEyebrow}
          </div>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            {c.listenTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
            {c.listenBody}
          </p>
          <div className="mx-auto mt-6 max-w-xl text-left">
            <SubscribeForm locale={locale} source={podcastPath(locale)} variant="inline" />
          </div>
          <p className="mt-10 text-base text-paper/70">
            {c.nominatePrompt}{" "}
            <a
              href={NOMINATE}
              className="font-medium text-accent-soft underline underline-offset-4 hover:text-paper"
            >
              {c.nominateLink}
            </a>
          </p>
        </div>
      </section>

      {/* Follow */}
      {social.length > 0 && (
        <section className="border-t border-paper/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-12 text-center">
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              {FOLLOW_LABEL[locale] ?? FOLLOW_LABEL.en}
            </div>
            <nav aria-label={FOLLOW_LABEL[locale] ?? FOLLOW_LABEL.en} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
              {social.map((x, i) => (
                <span key={x.name} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="text-[8px] text-accent-soft/50">◆</span>}
                  <a
                    href={x.url}
                    target="_blank"
                    rel="noreferrer me"
                    className="font-display text-lg text-paper/85 transition-colors hover:text-accent-soft"
                  >
                    {x.name}
                  </a>
                </span>
              ))}
            </nav>
            <div className="text-xs tracking-[0.2em] text-paper/40">@kontroversiashow</div>
          </div>
        </section>
      )}

      {/* Family */}
      <section className="border-t border-paper/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <p className="text-sm text-paper/60">
            {c.familyNote}
          </p>
          <nav aria-label={c.familyLabel} className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {family.map((f) =>
              f.external ? (
                <a
                  key={f.label}
                  href={f.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-paper/80 transition-colors hover:text-accent-soft"
                >
                  {f.label}
                </a>
              ) : (
                <Link
                  key={f.label}
                  href={f.href}
                  className="text-paper/80 transition-colors hover:text-accent-soft"
                >
                  {f.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      </section>

      <Footer messages={m.footer} locale={locale} nav={m.nav} />
    </main>
  );
}
