import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getMessages } from "@/i18n";
import type { LegalDoc } from "@/data/legal";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const m = getMessages("en");
  return (
    <main id="main" lang="en" className="min-h-screen bg-paper text-ink">
      <Nav locale="en" messages={m.nav} />
      <article className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="text-xs font-medium uppercase tracking-wider text-accent">jacquesmjean.com</div>
        <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tightish text-ink md:text-5xl">{doc.title}</h1>
        <p className="mt-3 text-sm text-ink-muted">Effective {doc.effective}</p>
        <p className="mt-8 border-l-2 border-accent pl-5 text-lg leading-relaxed text-ink">{doc.lead}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="font-display text-2xl font-medium text-ink">{s.heading}</h2>
            {s.table && (
              <div className="mt-5 overflow-x-auto rounded-lg border border-ink/10">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-paper-warm/60 text-xs uppercase tracking-wider text-ink-muted">
                    <tr>{s.table.head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="align-top">
                        {r.map((c, i) => <td key={i} className={`px-4 py-3 leading-relaxed ${i === 0 ? "font-medium text-ink" : "text-ink-soft"}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.paragraphs?.map((p) => <p key={p} className="mt-4 leading-relaxed text-ink-soft">{p}</p>)}
            {s.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-accent">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
      <Footer messages={m.footer} locale="en" nav={m.nav} />
    </main>
  );
}
