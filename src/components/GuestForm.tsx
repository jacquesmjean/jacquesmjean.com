"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { READERS_API, readersHeaders } from "@/lib/readers";
import { guestCopy, interviewLanguages } from "@/data/podcast-guest";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "mt-2 w-full rounded-md border border-paper/20 bg-paper/[0.06] px-4 py-3 text-[15px] text-paper placeholder:text-paper/40 focus:border-accent-soft focus:outline-none focus:ring-1 focus:ring-accent-soft";
const label = "block text-sm font-medium text-paper/85";
const hint = "mt-1 block text-xs text-paper/50";

export default function GuestForm({ locale, source }: { locale: Locale; source: string }) {
  const t = guestCopy[locale];
  const [kind, setKind] = useState<"self" | "nominate">("self");
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (get("company_website")) {
      setStatus("done");
      return;
    }
    const payload = {
      kind,
      name: get("name"),
      email: get("email"),
      guest_name: kind === "nominate" ? get("guest_name") || null : null,
      based_in: get("based_in"),
      role: get("role") || null,
      room: get("room") || null,
      story: get("story"),
      pain: get("pain") || null,
      impact: get("impact") || null,
      lesson: get("lesson") || null,
      angle: get("angle") || null,
      link: get("link") || null,
      interview_language: get("interview_language") || null,
      locale,
      source_path: source.slice(0, 300),
    };
    if (!payload.name || !payload.email || !payload.based_in || !payload.story) {
      setProblem(t.required);
      return;
    }
    if (payload.story.length < 20) {
      setProblem(t.tooShort);
      return;
    }
    setProblem(null);
    setStatus("sending");
    try {
      const res = await fetch(`${READERS_API}/guest_requests`, {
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

  const pill = (value: "self" | "nominate", text: string) => (
    <button
      type="button"
      aria-pressed={kind === value}
      onClick={() => setKind(value)}
      className={`rounded-full border px-5 py-2 text-sm transition-colors ${
        kind === value
          ? "border-accent-soft bg-accent-soft text-[#070E1A]"
          : "border-paper/25 text-paper/80 hover:border-accent-soft hover:text-accent-soft"
      }`}
    >
      {text}
    </button>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className={label}>{t.kindLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {pill("self", t.kindSelf)}
          {pill("nominate", t.kindNominate)}
        </div>
      </fieldset>
      <label className={label}>
        {t.fName}
        <input name="name" required autoComplete="name" maxLength={120} className={field} />
      </label>
      <label className={label}>
        {t.fEmail}
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
      </label>
      {kind === "nominate" && (
        <label className={`${label} sm:col-span-2`}>
          {t.fGuestName}
          <input name="guest_name" maxLength={120} className={field} />
        </label>
      )}
      <label className={label}>
        {t.fBasedIn}
        <input name="based_in" required maxLength={200} className={field} />
        <span className={hint}>{t.fBasedInHint}</span>
      </label>
      <label className={label}>
        {t.fRole}
        <input name="role" maxLength={200} className={field} />
      </label>
      <label className={label}>
        {t.fRoom}
        <select name="room" defaultValue="" className={field}>
          <option value="" className="text-ink">{t.choose}</option>
          {t.rooms.map((o) => (
            <option key={o.value} value={o.value} className="text-ink">{o.label}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        {t.fLanguage}
        <select name="interview_language" defaultValue={locale} className={field}>
          {interviewLanguages[locale].map((o) => (
            <option key={o.value} value={o.value} className="text-ink">{o.label}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fStory}
        <textarea name="story" required rows={5} maxLength={4000} className={field} />
        <span className={hint}>{t.fStoryHint}</span>
      </label>
      <div className="sm:col-span-2 border-t border-paper/15 pt-6">
        <h3 className="font-display text-xl text-paper">{t.whyHeading}</h3>
      </div>
      <label className={`${label} sm:col-span-2`}>
        {t.fPain}
        <textarea name="pain" rows={3} maxLength={2000} className={field} />
        <span className={hint}>{t.fPainHint}</span>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fImpact}
        <textarea name="impact" rows={3} maxLength={2000} className={field} />
        <span className={hint}>{t.fImpactHint}</span>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fLesson}
        <textarea name="lesson" rows={3} maxLength={2000} className={field} />
        <span className={hint}>{t.fLessonHint}</span>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fAngle}
        <textarea name="angle" rows={3} maxLength={2000} className={field} />
        <span className={hint}>{t.fAngleHint}</span>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fLink}
        <input name="link" type="url" inputMode="url" maxLength={500} className={field} />
        <span className={hint}>{t.fLinkHint}</span>
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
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
