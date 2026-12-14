"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  RELEASE_FUNCTION,
  RELEASE_VERSION,
  releaseSummary,
  releaseTerms,
  formatLongDate,
  type ReleaseRecord,
} from "@/data/release-terms";

type Load = "loading" | "ready" | "missing";

const serif = "font-['Cormorant_Garamond',Georgia,serif]";
const script = "font-['Pinyon_Script',cursive]";

export default function ReleaseSign() {
  const [load, setLoad] = useState<Load>("loading");
  const [rec, setRec] = useState<ReleaseRecord | null>(null);
  const [token, setToken] = useState("");
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [anonymous, setAnonymous] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [readOnly, setReadOnly] = useState(false);

  useEffect(() => {
    let t = "";
    let view = "";
    try {
      const q = new URLSearchParams(window.location.search);
      t = q.get("t") ?? "";
      view = q.get("view") ?? "";
    } catch {
      /* no token */
    }
    if (!t && view === "terms") {
      queueMicrotask(() => {
        setRec({
          created_at: new Date().toISOString(),
          guest_name: "",
          episode: null,
          recording_date: null,
          recording_place: null,
          terms_version: RELEASE_VERSION,
          signed_at: null,
          signed_name: null,
          anonymous: null,
          voided_at: null,
        });
        setReadOnly(true);
        setLoad("ready");
      });
      return;
    }
    if (!/^[a-f0-9]{48}$/.test(t)) {
      queueMicrotask(() => setLoad("missing"));
      return;
    }
    fetch(`${RELEASE_FUNCTION}?t=${t}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: ReleaseRecord) => {
        setToken(t);
        setRec(data);
        setLoad("ready");
      })
      .catch(() => setLoad("missing"));
  }, []);

  async function sign(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || !agree) {
      setProblem("Please type your full name and confirm you agree.");
      return;
    }
    setProblem(null);
    setSending(true);
    try {
      const r = await fetch(RELEASE_FUNCTION, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sign", t: token, signed_name: name.trim(), agree: true, anonymous }),
      });
      if (!r.ok) throw new Error();
      setRec(await r.json());
    } catch {
      setProblem("Something went wrong. Please try again, or write to engage@jacquesmjean.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main id="main" className="release-page min-h-screen bg-[#070E1A] px-4 py-10 text-[#1B2433] md:py-16">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Pinyon+Script&display=swap"
        precedence="default"
      />

      {load === "loading" && <p className="py-40 text-center text-sm tracking-[0.3em] text-[#C9A96E] uppercase">Loading</p>}

      {load === "missing" && (
        <div className="mx-auto max-w-xl py-32 text-center text-paper">
          <img src="/images/podcast/brand/kontroversia-mark.svg" alt="" aria-hidden="true" className="mx-auto mb-8 h-14" />
          <h1 className={`${serif} text-4xl`}>This link is not active.</h1>
          <p className="mt-4 text-paper/70">
            Please use the link from your invitation email, or write to{" "}
            <a className="text-[#C9A96E] underline" href="mailto:engage@jacquesmjean.com">engage@jacquesmjean.com</a>.
          </p>
        </div>
      )}

      {load === "ready" && rec && (
        <article className="release-sheet relative mx-auto max-w-3xl bg-[#FBF8F1] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]">
          <div className="pointer-events-none absolute inset-3 border border-[#C9A96E]/70 md:inset-5" />
          <div className="pointer-events-none absolute inset-[18px] border border-[#C9A96E]/30 md:inset-[26px]" />

          <div className="relative px-8 pb-14 pt-14 md:px-20 md:pb-20 md:pt-20">
            <header className="text-center">
              <img src="/images/podcast/brand/kontroversia-mark.svg" alt="" aria-hidden="true" className="mx-auto h-14 md:h-16" />
              <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.45em] text-[#8A6A35]">Kontroversia</div>
              <h1 className={`${serif} mt-6 text-4xl font-medium text-[#0F1E33] md:text-5xl`}>Guest Release</h1>
              <p className={`${serif} mt-3 text-lg italic text-[#5B6474]`}>The conversations the world is not having.</p>
              <div className="mx-auto mt-8 flex max-w-xs items-center gap-3">
                <span className="h-px flex-1 bg-[#C9A96E]" />
                <span className="text-[10px] text-[#C9A96E]">◆</span>
                <span className="h-px flex-1 bg-[#C9A96E]" />
              </div>
            </header>

            {rec.voided_at && (
              <p className="mt-8 border border-[#8A2C2C]/40 bg-[#8A2C2C]/5 p-4 text-center text-sm text-[#8A2C2C]">
                This release has been withdrawn and can no longer be signed.
              </p>
            )}

            <dl className="mt-10 grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
              {[
                ["Guest", rec.guest_name],
                ["Producer and host", "Jacques M. Jean"],
                ["Episode", rec.episode],
                ["Recording", [rec.recording_date, rec.recording_place].filter(Boolean).join(", ") || null],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k as string} className="border-b border-[#C9A96E]/40 pb-2">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6A35]">{k}</dt>
                    <dd className={`${serif} mt-1 text-xl text-[#0F1E33]`}>{v}</dd>
                  </div>
                ))}
            </dl>

            <section className="mt-12 border border-[#C9A96E]/50 bg-[#F4EEE1] px-6 py-7 md:px-9">
              <h2 className={`${serif} text-2xl font-semibold text-[#0F1E33]`}>In plain words</h2>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#2A3445]">
                {releaseSummary.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="mt-[3px] text-[10px] text-[#C9A96E]">◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className={`${serif} text-2xl font-semibold text-[#0F1E33]`}>Terms</h2>
              <ol className="mt-6 space-y-5">
                {releaseTerms.map((t, i) => (
                  <li key={t.title} className="grid grid-cols-[2.25rem_1fr] text-[15px] leading-relaxed text-[#2A3445]">
                    <span className={`${serif} text-xl text-[#8A6A35]`}>{String(i + 1).padStart(2, "0")}</span>
                    <p>
                      <strong className="font-semibold text-[#0F1E33]">{t.title}.</strong> {t.body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-14 border-t border-[#C9A96E] pt-10">
              {rec.signed_at ? (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6A35]">Signed by the guest</div>
                  <div className={`${script} mt-4 text-5xl text-[#0F1E33] md:text-6xl`}>{rec.signed_name}</div>
                  <div className="mt-2 h-px bg-[#0F1E33]/40" />
                  <p className="mt-3 text-sm text-[#5B6474]">
                    {rec.signed_name}, signed electronically on {formatLongDate(rec.signed_at)}.
                    {rec.anonymous ? " The guest asked to appear without name or identifying details." : ""}
                  </p>
                  <p className="mt-1 text-xs text-[#8A8F99]">Release version {rec.terms_version}</p>

                  <div className="mt-10">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6A35]">Producer and host</div>
                    <div className={`${script} mt-4 text-5xl text-[#0F1E33] md:text-6xl`}>Jacques M. Jean</div>
                    <div className="mt-2 h-px bg-[#0F1E33]/40" />
                    <p className="mt-3 text-sm text-[#5B6474]">Jacques M. Jean, Kontroversia</p>
                  </div>

                  <div className="no-print mt-12 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="rounded-md bg-[#0F1E33] px-6 py-3 text-sm font-semibold text-[#FBF8F1] transition-colors hover:bg-[#8A6A35]"
                    >
                      Print or save as PDF
                    </button>
                    <span className="text-sm text-[#5B6474]">Thank you. A copy stays on file with Kontroversia.</span>
                  </div>
                </div>
              ) : readOnly ? (
                <div>
                  <p className={`${serif} text-xl text-[#0F1E33]`}>
                    You accept this release when you tick the box on your invitation page. Jacques may also send you a personal copy to sign.
                  </p>
                  <p className="mt-3 text-xs text-[#8A8F99]">Release version {rec.terms_version}</p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print mt-8 rounded-md border border-[#0F1E33]/30 px-6 py-3 text-sm font-semibold text-[#0F1E33] transition-colors hover:border-[#8A6A35] hover:text-[#8A6A35]"
                  >
                    Print or save as PDF
                  </button>
                </div>
              ) : rec.voided_at ? null : (
                <form onSubmit={sign} className="no-print">
                  <h2 className={`${serif} text-2xl font-semibold text-[#0F1E33]`}>Your signature</h2>
                  <label className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6A35]">
                    Type your full name
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      maxLength={120}
                      className="mt-3 block w-full border-0 border-b border-[#0F1E33]/40 bg-transparent px-0 py-2 text-lg font-normal normal-case tracking-normal text-[#0F1E33] focus:border-[#8A6A35] focus:outline-none focus:ring-0"
                    />
                  </label>
                  <div aria-hidden="true" className={`${script} mt-4 min-h-[4.5rem] text-5xl text-[#0F1E33] md:text-6xl`}>
                    {name}
                  </div>

                  <label className="mt-6 flex items-start gap-3 text-[15px] text-[#2A3445]">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-[#8A6A35]" />
                    <span>I have read this release and I agree to it. My typed name is my signature.</span>
                  </label>
                  <label className="mt-3 flex items-start gap-3 text-[15px] text-[#2A3445]">
                    <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="mt-1 h-4 w-4 accent-[#8A6A35]" />
                    <span>I would like to appear without my name or other identifying details.</span>
                  </label>

                  {problem && <p role="alert" className="mt-4 text-sm text-[#8A2C2C]">{problem}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-8 rounded-md bg-[#0F1E33] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FBF8F1] transition-colors hover:bg-[#8A6A35] disabled:opacity-60"
                  >
                    {sending ? "Signing…" : "Sign the release"}
                  </button>
                  <p className="mt-4 text-xs text-[#8A8F99]">
                    Questions before you sign? Write to engage@jacquesmjean.com.
                  </p>
                </form>
              )}
            </section>

            <footer className="mt-16 text-center text-[10px] uppercase tracking-[0.35em] text-[#8A8F99]">
              Kontroversia · A podcast by Jacques M. Jean · jacquesmjean.com/podcast
            </footer>
          </div>
        </article>
      )}
    </main>
  );
}
