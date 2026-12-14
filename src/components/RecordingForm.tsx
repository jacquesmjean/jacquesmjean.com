"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { READERS_API, readersHeaders } from "@/lib/readers";
import { inviteCopy } from "@/data/podcast-invite";
import { RELEASE_VERSION } from "@/data/release-terms";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "mt-2 w-full rounded-md border border-paper/20 bg-paper/[0.06] px-4 py-3 text-[15px] text-paper placeholder:text-paper/40 focus:border-accent-soft focus:outline-none focus:ring-1 focus:ring-accent-soft [color-scheme:dark]";
const label = "block text-sm font-medium text-paper/85";
const hint = "mt-1 block text-xs text-paper/50";

export default function RecordingForm({ locale, source }: { locale: Locale; source: string }) {
  const t = inviteCopy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);
  const [format, setFormat] = useState<"remote" | "in-person">("remote");

  // The guest's own time zone and the invite reference, read when they submit.
  function context() {
    let timezone: string | null = null;
    let ref: string | null = null;
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      ref = new URLSearchParams(window.location.search).get("ref")?.slice(0, 100) ?? null;
    } catch {
      /* optional */
    }
    return { timezone, ref };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (get("company_website")) {
      setStatus("done");
      return;
    }
    // datetime-local values are in the guest's own clock; convert to an exact moment.
    const slots = ["slot1", "slot2", "slot3"]
      .map((k) => get(k))
      .filter(Boolean)
      .map((v) => new Date(v));
    if (!get("name") || !get("email") || slots.length === 0) {
      setProblem(t.required);
      return;
    }
    if (slots.some((d) => isNaN(d.getTime()) || d.getTime() < Date.now())) {
      setProblem(t.past);
      return;
    }
    if (fd.get("release") !== "yes") {
      setProblem(t.releaseRequired);
      return;
    }
    const { timezone, ref } = context();
    const payload = {
      name: get("name"),
      email: get("email"),
      phone: get("phone") || null,
      timezone,
      format,
      city: format === "in-person" ? get("city") || null : null,
      slot1: slots[0].toISOString(),
      slot2: slots[1]?.toISOString() ?? null,
      slot3: slots[2]?.toISOString() ?? null,
      topic: get("topic") || null,
      notes: get("notes") || null,
      ref,
      release_accepted: true,
      release_version: RELEASE_VERSION,
      locale,
      source_path: source.slice(0, 300),
    };
    setProblem(null);
    setStatus("sending");
    try {
      const res = await fetch(`${READERS_API}/recording_requests`, {
        method: "POST",
        headers: { ...readersHeaders, Prefer: "return=minimal" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg border border-accent-soft/40 bg-paper/[0.04] p-8 text-lg leading-relaxed text-paper">
        {t.done}
      </div>
    );
  }

  const pill = (value: "remote" | "in-person", text: string) => (
    <button
      type="button"
      aria-pressed={format === value}
      onClick={() => setFormat(value)}
      className={`rounded-full border px-5 py-2 text-sm transition-colors ${
        format === value
          ? "border-accent-soft bg-accent-soft text-[#070E1A]"
          : "border-paper/25 text-paper/80 hover:border-accent-soft hover:text-accent-soft"
      }`}
    >
      {text}
    </button>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <label className={label}>
        {t.fName}
        <input name="name" required autoComplete="name" maxLength={120} className={field} />
      </label>
      <label className={label}>
        {t.fEmail}
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
      </label>
      <label className={label}>
        {t.fPhone}
        <input name="phone" type="tel" autoComplete="tel" maxLength={60} className={field} />
        <span className={hint}>{t.fPhoneHint}</span>
      </label>
      <div />
      <fieldset className="sm:col-span-2">
        <legend className={label}>{t.fFormat}</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {pill("remote", t.remote)}
          {pill("in-person", t.inPerson)}
        </div>
      </fieldset>
      {format === "in-person" && (
        <label className={`${label} sm:col-span-2`}>
          {t.fCity}
          <input name="city" maxLength={200} className={field} />
        </label>
      )}
      <fieldset className="sm:col-span-2">
        <legend className={label}>{t.fSlots}</legend>
        <span className={hint}>{t.fSlotsHint}</span>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <label key={n} className="block text-xs text-paper/60">
              {t.slot} {n}
              <input name={`slot${n}`} type="datetime-local" required={n === 1} className={field} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className={`${label} sm:col-span-2`}>
        {t.fTopic}
        <textarea name="topic" rows={3} maxLength={2000} className={field} />
        <span className={hint}>{t.fTopicHint}</span>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fNotes}
        <textarea name="notes" rows={2} maxLength={2000} className={field} />
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2 rounded-lg border border-accent-soft/30 bg-paper/[0.03] p-5">
        <label className="flex items-start gap-3 text-[15px] text-paper/90">
          <input type="checkbox" name="release" value="yes" required className="mt-1 h-4 w-4 accent-[#C9A96E]" />
          <span>
            {t.fReleasePre}
            <a href="/podcast/release/?view=terms" target="_blank" rel="noopener" className="font-medium text-accent-soft underline underline-offset-4 hover:text-paper">
              {t.fReleaseLink}
            </a>
            {t.fReleasePost} *
            <span className="mt-1 block text-xs text-paper/50">{t.releaseNote}</span>
          </span>
        </label>
      </div>
      <div className="sm:col-span-2">
        {problem && <p role="alert" className="mb-4 text-sm text-accent-soft">{problem}</p>}
        {status === "error" && <p role="alert" className="mb-4 text-sm text-accent-soft">{t.error}</p>}
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-accent-soft px-7 py-3.5 text-sm font-semibold text-[#070E1A] transition-colors hover:bg-paper disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p className="mt-4 text-xs text-paper/50">{t.privacy}</p>
      </div>
    </form>
  );
}
