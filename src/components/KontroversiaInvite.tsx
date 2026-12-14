import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RecordingForm from "@/components/RecordingForm";
import { getMessages, locales, type Locale } from "@/i18n";
import { inviteCopy } from "@/data/podcast-invite";

export function invitePath(locale: Locale): string {
  return locale === "en" ? "/podcast/invite/" : `/${locale}/podcast/invite/`;
}

export default function KontroversiaInvite({ locale = "en" }: { locale?: Locale }) {
  const m = getMessages(locale);
  const t = inviteCopy[locale];
  const alternates = Object.fromEntries(locales.map((l) => [l, invitePath(l)]));

  return (
    <main id="main" lang={locale} className="min-h-screen bg-[#070E1A] text-paper">
      <Nav locale={locale} messages={m.nav} alternates={alternates} />

      <section className="relative isolate overflow-hidden border-b border-paper/10">
        <img
          src="/images/podcast/kontroversia-studio.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_70%] opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070E1A]/80 via-[#070E1A]/70 to-[#070E1A]" />
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
          <img src="/images/podcast/brand/kontroversia-mark.svg" alt="" aria-hidden="true" className="mb-8 h-12 w-auto md:h-16" />
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">{t.eyebrow}</div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight text-paper md:text-6xl">{t.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">{t.intro}</p>
        </div>
      </section>

      <section className="border-b border-paper/10 bg-[#0B1526]">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="font-display text-2xl font-medium text-paper md:text-3xl">{t.expectTitle}</h2>
            <ul className="mt-8 space-y-6">
              {t.expect.map((x) => (
                <li key={x.title} className="border-t border-paper/15 pt-5">
                  <div className="font-display text-xl text-paper">{x.title}</div>
                  <p className="mt-1 text-base text-paper/65">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-paper md:text-3xl">{t.prepTitle}</h2>
            <ol className="mt-8 space-y-5">
              {t.prep.map((p, i) => (
                <li key={p} className="flex gap-5 border-t border-paper/15 pt-5">
                  <span className="font-display text-2xl text-accent-soft">{i + 1}</span>
                  <span className="text-base leading-relaxed text-paper/80">{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-20">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
          <h2 className="font-display text-3xl font-medium text-paper md:text-5xl">{t.formTitle}</h2>
          <p className="mt-4 text-lg text-paper/70">{t.formIntro}</p>
          <div className="relative mt-10">
            <RecordingForm locale={locale} source={invitePath(locale)} />
          </div>
        </div>
      </section>

      <Footer messages={m.footer} locale={locale} nav={m.nav} />
    </main>
  );
}
