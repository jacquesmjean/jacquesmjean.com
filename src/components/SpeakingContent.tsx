import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { getMessages, locales, localeHref, type Locale } from "@/i18n";
import { bookingCopy } from "@/data/speaking-booking";

const PDF_HREF = "/jacques-m-jean-leadership-brief.pdf";

export default function SpeakingContent({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const s = m.speaking;
  const b = bookingCopy[locale];
  const SITE = "https://jacquesmjean.com";
  const pageUrl = `${SITE}${localeHref(locale) === "/" ? "" : localeHref(locale)}/speaking`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: s.metaTitle,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#jacques` },
    mainEntity: { "@id": `${SITE}/#jacques` },
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#speaking`,
    name: b.metaTitle,
    serviceType: "Keynote speaking",
    description: b.metaDescription,
    url: pageUrl,
    provider: { "@id": `${SITE}/#jacques` },
    areaServed: "Worldwide",
    availableLanguage: ["en", "fr", "ht", "es", "pt"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: b.formatsTitle,
      itemListElement: b.formats.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f.title, description: f.body },
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: b.heroCta,
      target: `${pageUrl}#book`,
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: locale,
    mainEntity: b.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const alternates = Object.fromEntries(
    locales.map((l) => [l, `${l === "en" ? "" : `/${l}`}/speaking/`]),
  );

  return (
    <main id="main" lang={locale} className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([webpage, service, faqLd]) }}
      />
      <Nav locale={locale} messages={m.nav} alternates={alternates} />

      {/* Header */}
      <section className="border-b border-ink/5">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
                {s.eyebrow}
              </div>
              <h1 className="font-display text-4xl font-medium leading-tight tracking-tightish text-ink md:text-6xl text-balance">
                {s.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                {s.intro}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-accent transition-colors"
                >
                  {b.heroCta}
                </a>
                <a
                  href={PDF_HREF}
                  download
                  className="rounded-md border border-ink/20 px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  {s.downloadCta}
                </a>
              </div>
              <p className="mt-4 text-sm text-ink-muted">{b.heroNote}</p>
            </div>
            <div className="hidden md:block">
              <img
                src="/images/headshot.png"
                alt="Jacques M. Jean"
                width={420}
                height={520}
                className="w-full max-w-sm rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(15,30,51,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="border-b border-ink/5 bg-paper-warm/40">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
            {s.themesEyebrow}
          </div>
          <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-ink md:text-5xl">
            {s.themesHeadline}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {s.themes.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-ink/10 bg-paper p-7"
              >
                <h3 className="font-display text-xl font-medium leading-snug text-ink">
                  {t.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section id="formats" className="border-b border-ink/5">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
            {b.formatsEyebrow}
          </div>
          <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-ink md:text-5xl">
            {b.formatsTitle}
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {b.formats.map((f) => (
              <div key={f.title} className="bg-paper p-7 md:p-9">
                <div className="text-xs font-medium uppercase tracking-wider text-ink-muted">{f.length}</div>
                <h3 className="mt-3 font-display text-2xl font-medium text-ink">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-ink-soft">{b.deliveryNote}</p>
        </div>
      </section>

      {/* Bio */}
      <section className="border-b border-ink/5">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
                {s.bioEyebrow}
              </div>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-ink md:text-4xl">
                {s.bioHeadline}
              </h2>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-ink-soft">{s.bio1}</p>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {s.bio2}
              </p>
              <dl className="mt-10 space-y-3 border-t border-ink/10 pt-8">
                {s.facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex flex-col gap-1 sm:flex-row sm:gap-4"
                  >
                    <dt className="w-32 shrink-0 text-xs font-medium uppercase tracking-wider text-ink-muted pt-0.5">
                      {f.label}
                    </dt>
                    <dd className="text-[15px] text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section id="how" className="border-b border-ink/5 bg-paper-warm/40">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
            {b.stepsEyebrow}
          </div>
          <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-ink md:text-5xl">
            {b.stepsTitle}
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {b.steps.map((st, i) => (
              <li key={st.title} className="border-t border-ink/15 pt-6">
                <span className="font-display text-3xl font-medium text-accent">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-medium text-ink">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-ink/5">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
          <div>
            <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent">
              {b.faqEyebrow}
            </div>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-ink md:text-5xl">
              {b.faqTitle}
            </h2>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {b.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-medium text-ink">
                  <h3>{f.q}</h3>
                  <span aria-hidden="true" className="mt-1 text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="relative scroll-mt-20 bg-ink text-paper">
        <div className="paper-grain absolute inset-0 opacity-10 pointer-events-none" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
          <div>
            <div className="mb-4 text-xs font-medium uppercase tracking-wider text-accent-soft">
              {b.formEyebrow}
            </div>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tightish text-paper md:text-5xl">
              {b.formTitle}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-paper-warm/80">{b.formIntro}</p>
            <p className="mt-8 text-sm text-paper-warm/70">
              {b.orEmail}{" "}
              <a
                href={`mailto:engage@jacquesmjean.com?subject=${encodeURIComponent(b.formEyebrow)}`}
                className="font-medium text-paper underline underline-offset-4 hover:text-accent-soft"
              >
                engage@jacquesmjean.com
              </a>
            </p>
            <a
              href={PDF_HREF}
              download
              className="mt-4 inline-block text-sm font-medium text-paper-warm/80 underline underline-offset-4 hover:text-paper"
            >
              {s.downloadCta}
            </a>
          </div>
          <div className="relative">
            <BookingForm locale={locale} source={`${localeHref(locale) === "/" ? "" : localeHref(locale)}/speaking`} />
          </div>
        </div>
      </section>

      <Footer messages={m.footer} locale={locale} nav={m.nav} />
    </main>
  );
}
