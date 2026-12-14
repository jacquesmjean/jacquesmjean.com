"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { RELEASE_FUNCTION, type ReleaseRecord } from "@/data/release-terms";

const SITE = "https://jacquesmjean.com";
const STORE = "kv-release-admin";
const signLink = (token: string) => `${SITE}/podcast/release/?t=${token}`;

type Row = ReleaseRecord & { id: string; token: string };

function status(r: Row): { label: string; tone: string } {
  if (r.voided_at) return { label: "Withdrawn", tone: "border-paper/20 text-paper/50" };
  if (r.signed_at) return { label: "Signed", tone: "border-emerald-400/50 bg-emerald-400/10 text-emerald-300" };
  if (r.viewed_at) return { label: "Opened", tone: "border-[#C9A96E]/60 bg-[#C9A96E]/10 text-[#E2C892]" };
  if (r.sent_at) return { label: "Sent", tone: "border-sky-300/40 bg-sky-300/10 text-sky-200" };
  return { label: "Draft", tone: "border-paper/25 text-paper/70" };
}
const short = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";

function mailto(r: Row) {
  const first = r.guest_name.split(" ")[0];
  const subject = "Your Kontroversia guest release";
  const body = [
    `${first},`,
    "",
    `Thank you again for joining me on Kontroversia${r.episode ? ` for "${r.episode}"` : ""}.`,
    "",
    "Before we record, please read and sign your guest release here. It takes two minutes:",
    signLink(r.token),
    "",
    "In short: you review the episode before it goes out, you can pull out before it is published, and you can ask to stay anonymous if speaking openly is not safe.",
    "",
    "Jacques",
  ].join("\n");
  const to = r.guest_email ? encodeURIComponent(r.guest_email) : "";
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const field =
  "mt-2 w-full rounded-md border border-paper/20 bg-paper/[0.06] px-4 py-3 text-[15px] text-paper placeholder:text-paper/40 focus:border-[#C9A96E] focus:outline-none focus:ring-1 focus:ring-[#C9A96E]";

export default function ReleaseAdmin() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "open" | "signed">("all");

  const call = useCallback(async (k: string, body: object) => {
    const r = await fetch(RELEASE_FUNCTION, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": k },
      body: JSON.stringify(body),
    });
    if (r.status === 401) throw new Error("unauthorized");
    if (!r.ok) throw new Error("failed");
    return r.json();
  }, []);

  const refresh = useCallback(
    async (k: string) => {
      const data = await call(k, { action: "list" });
      setRows(data);
      setAuthed(true);
    },
    [call],
  );

  useEffect(() => {
    let saved = "";
    try {
      saved = localStorage.getItem(STORE) ?? "";
    } catch {
      /* private window */
    }
    if (!saved) return;
    refresh(saved)
      .then(() => setKey(saved))
      .catch(() => {
        try {
          localStorage.removeItem(STORE);
        } catch {
          /* ignore */
        }
      });
  }, [refresh]);

  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const k = String(new FormData(e.currentTarget).get("key") ?? "").trim();
    setBusy(true);
    setProblem(null);
    try {
      await refresh(k);
      setKey(k);
      try {
        localStorage.setItem(STORE, k);
      } catch {
        /* ignore */
      }
    } catch {
      setProblem("That key did not work.");
    } finally {
      setBusy(false);
    }
  }

  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (get("guest_name").length < 2) {
      setProblem("Add the guest's full name.");
      return;
    }
    setBusy(true);
    setProblem(null);
    try {
      const row: Row = await call(key, {
        action: "create",
        guest_name: get("guest_name"),
        guest_email: get("guest_email"),
        episode: get("episode"),
        recording_date: get("recording_date"),
        recording_place: get("recording_place"),
      });
      setRows((rs) => [row, ...rs]);
      form.reset();
    } catch {
      setProblem("Could not create the release. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function send(r: Row) {
    window.location.href = mailto(r);
    try {
      const updated: Row = await call(key, { action: "sent", id: r.id });
      setRows((rs) => rs.map((x) => (x.id === r.id ? updated : x)));
    } catch {
      /* the email still opened */
    }
  }

  async function copy(r: Row) {
    try {
      await navigator.clipboard.writeText(signLink(r.token));
      setCopied(r.id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      window.prompt("Copy this link", signLink(r.token));
    }
  }

  async function withdraw(r: Row) {
    try {
      const updated: Row = await call(key, { action: "void", id: r.id });
      setRows((rs) => rs.map((x) => (x.id === r.id ? updated : x)));
    } catch {
      setProblem("Could not withdraw it.");
    }
  }

  function lock() {
    try {
      localStorage.removeItem(STORE);
    } catch {
      /* ignore */
    }
    setAuthed(false);
    setKey("");
    setRows([]);
  }

  const counts = {
    total: rows.filter((r) => !r.voided_at).length,
    waiting: rows.filter((r) => !r.voided_at && !r.signed_at).length,
    signed: rows.filter((r) => r.signed_at).length,
  };
  const shown = rows.filter((r) =>
    filter === "all" ? true : filter === "signed" ? !!r.signed_at : !r.signed_at && !r.voided_at,
  );

  return (
    <main id="main" className="min-h-screen bg-[#070E1A] text-paper">
      <header className="border-b border-[#C9A96E]/25">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-4">
            <img src="/images/podcast/brand/kontroversia-mark.svg" alt="" aria-hidden="true" className="h-10" />
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C9A96E]">Kontroversia</div>
              <div className="font-display text-xl text-paper">Guest releases</div>
            </div>
          </div>
          {authed && (
            <button onClick={lock} className="text-xs uppercase tracking-[0.25em] text-paper/50 hover:text-[#C9A96E]">
              Lock
            </button>
          )}
        </div>
      </header>

      {!authed ? (
        <form onSubmit={unlock} className="mx-auto max-w-md px-6 py-32">
          <h1 className="font-display text-3xl">Private. Enter your admin key.</h1>
          <input name="key" type="password" autoComplete="current-password" className={field} />
          {problem && <p className="mt-3 text-sm text-[#E2C892]">{problem}</p>}
          <button disabled={busy} className="mt-6 rounded-md bg-[#C9A96E] px-6 py-3 text-sm font-semibold text-[#070E1A] hover:bg-paper disabled:opacity-60">
            {busy ? "Checking…" : "Open"}
          </button>
        </form>
      ) : (
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Releases", counts.total],
              ["Waiting for signature", counts.waiting],
              ["Signed", counts.signed],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-[#C9A96E]/25 bg-paper/[0.03] p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E]">{k}</div>
                <div className="mt-2 font-display text-4xl">{v}</div>
              </div>
            ))}
          </div>

          <section className="mt-12 rounded-lg border border-paper/10 bg-[#0B1526] p-6 md:p-8">
            <h2 className="font-display text-2xl">New release</h2>
            <form onSubmit={create} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <label className="text-sm text-paper/80">Guest full name *<input name="guest_name" className={field} /></label>
              <label className="text-sm text-paper/80">Guest email<input name="guest_email" type="email" className={field} /></label>
              <label className="text-sm text-paper/80">Episode<input name="episode" placeholder="Working title" className={field} /></label>
              <label className="text-sm text-paper/80">Recording date<input name="recording_date" placeholder="e.g. January 12, 2027" className={field} /></label>
              <label className="text-sm text-paper/80">Recording place<input name="recording_place" placeholder="City, or Remote" className={field} /></label>
              <div className="flex items-end">
                <button disabled={busy} className="w-full rounded-md bg-[#C9A96E] px-6 py-3 text-sm font-semibold text-[#070E1A] hover:bg-paper disabled:opacity-60">
                  {busy ? "Creating…" : "Create release"}
                </button>
              </div>
            </form>
            {problem && <p className="mt-4 text-sm text-[#E2C892]">{problem}</p>}
          </section>

          <section className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl">All releases</h2>
              <div className="flex gap-2">
                {(["all", "open", "signed"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.2em] ${filter === f ? "border-[#C9A96E] bg-[#C9A96E] text-[#070E1A]" : "border-paper/20 text-paper/70 hover:border-[#C9A96E]"}`}
                  >
                    {f === "open" ? "Waiting" : f}
                  </button>
                ))}
              </div>
            </div>

            {shown.length === 0 ? (
              <p className="mt-8 text-paper/50">Nothing here yet. Create a release above.</p>
            ) : (
              <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
                {shown.map((r) => {
                  const s = status(r);
                  return (
                    <li key={r.id} className="grid gap-4 py-5 md:grid-cols-[1.4fr_1fr_auto] md:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-display text-xl">{r.guest_name}</span>
                          <span className={`rounded-full border px-3 py-0.5 text-[11px] uppercase tracking-[0.18em] ${s.tone}`}>{s.label}</span>
                          {r.anonymous && <span className="text-[11px] uppercase tracking-[0.18em] text-[#E2C892]">Anonymous</span>}
                        </div>
                        <div className="mt-1 text-sm text-paper/55">
                          {[r.episode, r.recording_date, r.recording_place, r.guest_email].filter(Boolean).join(" · ") || "No details"}
                        </div>
                      </div>
                      <div className="text-xs leading-relaxed text-paper/50">
                        Created {short(r.created_at)}
                        {r.sent_at && <> · Sent {short(r.sent_at)}</>}
                        {r.viewed_at && <> · Opened {short(r.viewed_at)}</>}
                        {r.signed_at && <span className="text-emerald-300"> · Signed {short(r.signed_at)}</span>}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {!r.signed_at && !r.voided_at && (
                          <button onClick={() => send(r)} className="rounded-md bg-[#C9A96E] px-4 py-2 text-xs font-semibold text-[#070E1A] hover:bg-paper">
                            {r.sent_at ? "Send again" : "Send"}
                          </button>
                        )}
                        <button onClick={() => copy(r)} className="rounded-md border border-paper/25 px-4 py-2 text-xs text-paper/80 hover:border-[#C9A96E]">
                          {copied === r.id ? "Copied" : "Copy link"}
                        </button>
                        <a href={signLink(r.token)} target="_blank" rel="noreferrer" className="rounded-md border border-paper/25 px-4 py-2 text-xs text-paper/80 hover:border-[#C9A96E]">
                          {r.signed_at ? "View signed" : "Preview"}
                        </a>
                        {!r.signed_at && !r.voided_at && (
                          <button onClick={() => withdraw(r)} className="rounded-md px-3 py-2 text-xs text-paper/40 hover:text-[#E2C892]">
                            Withdraw
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
