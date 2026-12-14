import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SubscribeForm from "@/components/SubscribeForm";
import { getMessages } from "@/i18n";

const SITE = "https://jacquesmjean.com";
const PAGE = `${SITE}/podcast`;
const NOMINATE =
  "mailto:engage@jacquesmjean.com?subject=Kontroversia%20guest%20nomination";

const rooms = [
  {
    n: "01",
    title: "Power",
    body: "Who decides, who pays, and who is left out. Elections, aid, diplomacy, and the deals nobody publishes.",
  },
  {
    n: "02",
    title: "Money",
    body: "How business really gets done between America, Africa, the Caribbean, and Latin America. The wins, the losses, and what they cost.",
  },
  {
    n: "03",
    title: "Machines",
    body: "AI, data, and who owns them. What changes for a small business, a city, or a country when intelligence becomes the new currency.",
  },
  {
    n: "04",
    title: "Diaspora",
    body: "People who left home and built something, and people who stayed and built anyway. The success stories, and the lessons nobody posts.",
  },
];

const rules = [
  "We argue with ideas, not people.",
  "Every claim gets a source.",
  "The guest gets the last word.",
  "No one is too small to be heard. No one is too big to be asked.",
];

const essays = [
  {
    href: "/perspectives/the-only-army-that-came-haiti-bukele/",
    tag: "Haiti",
    title: "The Only Army That Came",
  },
  {
    href: "/perspectives/how-three-signed-deals-slipped-away-gabon-huawei/",
    tag: "Africa",
    title: "How Three Signed Deals Slipped Away",
  },
  {
    href: "/perspectives/what-if-intelligence-is-the-new-currency-in-time/",
    tag: "AI & Society",
    title: "What If Intelligence Is the New Currency?",
  },
  {
    href: "/perspectives/most-valuable-man-in-america-had-no-security-detail/",
    tag: "Security",
    title: "The Most Valuable Man in America Had No Security Detail",
  },
];

const family = [
  { label: "Perspectives", href: "/perspectives/", external: false },
  { label: "TechFides", href: "https://techfides.com", external: true },
  { label: "YourLifeInSeconds", href: "https://yourlifeinseconds.com", external: true },
  { label: "Essential Goody", href: "https://essentialgoody.com", external: true },
];

export default function KontroversiaContent() {
  const m = getMessages("en");

  const series = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${PAGE}#series`,
    name: "Kontroversia",
    alternateName: "Kontroversia with Jacques M. Jean",
    description:
      "The conversations the world is not having. Business, power, technology, and the diaspora. A global show recorded on the road with the change makers the world does not see.",
    url: PAGE,
    inLanguage: "en",
    image: `${SITE}/images/podcast/kontroversia-og.jpg`,
    author: { "@id": `${SITE}/#jacques` },
    publisher: { "@id": `${SITE}/#jacques` },
  };

  return (
    <main id="main" lang="en" className="min-h-screen bg-[#070E1A] text-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(series) }}
      />
      <Nav locale="en" messages={m.nav} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src="/images/podcast/kontroversia-studio.jpg"
          alt="Two leather armchairs face each other across a low table, two broadcast microphones angled toward them, a brass lamp glowing and a coastal city at night beyond the windows"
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
            A podcast by Jacques M. Jean
          </div>
          <h1 className="mt-6 font-display text-[2.1rem] font-semibold uppercase leading-none tracking-[0.08em] text-paper sm:text-6xl md:text-8xl md:tracking-[0.16em]">
            Kontroversia
          </h1>
          <div className="mt-6 h-px w-24 bg-accent-soft/70" />
          <p className="mt-6 max-w-2xl font-display text-2xl font-medium leading-snug text-paper md:text-4xl">
            The conversations the world is not having.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">
            Business, power, technology, and the diaspora. A global show,
            recorded on the road with the people changing the world while
            nobody is watching.
          </p>
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.28em] text-accent-soft/80">
            Port-au-Prince · Libreville · São&nbsp;Paulo · Prague · Guadalajara · Houston
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#listen"
              className="rounded-md bg-accent-soft px-6 py-3 text-sm font-semibold text-[#070E1A] transition-colors hover:bg-paper"
            >
              Get the first episode
            </a>
            <a
              href={NOMINATE}
              className="rounded-md border border-paper/30 px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-accent-soft hover:text-accent-soft"
            >
              Nominate a guest
            </a>
            <span className="text-xs uppercase tracking-[0.2em] text-paper/50">
              First episodes in 2027
            </span>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="border-t border-paper/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-32">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              Why Kontroversia
            </div>
            <blockquote className="mt-6 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
              The people changing the world are rarely the ones on stage.
            </blockquote>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-paper/75">
            <p>
              I have spent 25 years working in 15 countries. The most important
              people I met were almost never on a panel.
            </p>
            <p>
              A fisherman in Libreville who knows exactly what his catch is worth
              and cannot get that price. A lawyer in Houston running his own AI
              to fund social causes around the world. A doctor in Minnesota
              starting over so that this time, he owns what he builds.
            </p>
            <p>
              They carry what the headlines miss. And they are often the most
              controversial voices in the room, because they say what everyone
              else is only thinking.
            </p>
            <p className="text-paper">
              Kontroversia is where we say it out loud. Not to start a fight. To
              start the thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Four rooms */}
      <section id="topics" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            Four rooms
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            Every episode walks into one of them.
          </h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-paper/10 bg-paper/10 sm:grid-cols-2">
            {rooms.map((r) => (
              <div key={r.title} className="bg-[#0B1526] p-8 md:p-10">
                <div className="font-display text-sm tracking-[0.2em] text-accent-soft">
                  {r.n}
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
            alt="Two microphones, a field recorder, headphones and two coffees on a wooden table in a sunlit Caribbean courtyard with bougainvillea and an iron balcony"
            className="w-full rounded-lg object-cover shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
            loading="lazy"
          />
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
              On the road
            </div>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
              Recorded where the story is.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-paper/75">
              In a studio when it makes sense. In a courtyard in Cap-Haïtien, a
              café in Libreville, a church hall in Texas, or a factory floor when
              it does not.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-paper/75">
              Africa, the Caribbean, Latin America, Europe, Asia, and across the
              United States. Wherever someone is building without an audience.
            </p>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            The rules of the table
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            Controversial is not the same as careless.
          </h2>
          <ol className="mt-14 grid gap-8 md:grid-cols-2">
            {rules.map((rule, i) => (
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

      {/* Essays */}
      <section id="read" className="border-t border-paper/10">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            Before the first episode
          </div>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            Start with the essays that started the conversation.
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {essays.map((e) => (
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
                <div className="mt-5 text-sm text-paper/50">Read the essay →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Listen */}
      <section id="listen" className="border-t border-paper/10 bg-[#0B1526]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent-soft">
            First listeners
          </div>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-paper md:text-5xl">
            Be there for the first episode.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
            Join the list. You will hear the first episode before it goes public,
            with the essay that goes with it.
          </p>
          <div className="mx-auto mt-6 max-w-xl text-left">
            <SubscribeForm locale="en" source="/podcast" variant="inline" />
          </div>
          <p className="mt-10 text-base text-paper/70">
            Know someone the world should hear?{" "}
            <a
              href={NOMINATE}
              className="font-medium text-accent-soft underline underline-offset-4 hover:text-paper"
            >
              Nominate a guest.
            </a>
          </p>
        </div>
      </section>

      {/* Family */}
      <section className="border-t border-paper/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <p className="text-sm text-paper/60">
            Kontroversia is part of the work of Jacques M. Jean.
          </p>
          <nav aria-label="Related work" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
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

      <Footer messages={m.footer} locale="en" nav={m.nav} />
    </main>
  );
}
