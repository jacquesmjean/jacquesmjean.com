"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { READERS_API, readersHeaders } from "@/lib/readers";
import { guestCopy, interviewLanguages } from "@/data/podcast-guest";

type Status = "idle" | "sending" | "done" | "error";

// Quiet, editorial fields: a hairline underline instead of heavy boxes.
const field =
  "mt-2 block w-full border-0 border-b border-paper/20 bg-transparent px-0 py-2.5 font-sans text-[16px] font-normal normal-case tracking-normal text-paper placeholder:text-paper/30 transition-colors focus:border-accent-soft focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:shadow-[0_1px_0_0_#C9A96E]";
const area = `${field} resize-none leading-relaxed`;
const label = "block text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-soft/90";
const hint = "mt-2 block text-xs leading-relaxed text-paper/45";
const select = `${field} cursor-pointer appearance-none bg-[length:12px] bg-[right_2px_center] bg-no-repeat pr-6 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23C9A96E%22 stroke-width=%221.5%22/></svg>')]`;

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
      <div role="status" className="relative border border-accent-soft/40 bg-[#0B1526] p-10 text-center md:p-14">
        <img src="/images/podcast/brand/kontroversia-mark.svg" alt="" aria-hidden="true" className="mx-auto h-10" />
        <p className="mt-6 font-display text-2xl leading-snug text-paper">{t.done}</p>
      </div>
    );
  }

  const pill = (value: "self" | "nominate", text: string) => (
    <button
      type="button"
      aria-pressed={kind === value}
      onClick={() => setKind(value)}
      className={`rounded-full border px-5 py-2 text-sm tracking-wide transition-colors ${
        kind === value
          ? "border-accent-soft bg-accent-soft text-[#070E1A]"
          : "border-paper/20 text-paper/75 hover:border-accent-soft hover:text-accent-soft"
      }`}
    >
      {text}
    </button>
  );

  const step = (n: string, title: string) => (
    <div className="flex items-baseline gap-4 sm:col-span-2">
      <span className="font-display text-sm text-accent-soft">{n}</span>
      <span className="font-display text-xl text-paper">{title}</span>
      <span className="h-px flex-1 translate-y-[-4px] bg-gradient-to-r from-accent-soft/40 to-transparent" />
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative border border-accent-soft/30 bg-gradient-to-b from-[#0B1526] to-[#08111F] p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] md:p-12"
    >
      <div className="pointer-events-none absolute inset-2 border border-accent-soft/10" />
      <div className="relative grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {step("01", t.stepAbout)}
        <fieldset className="sm:col-span-2">
          <legend className={label}>{t.kindLabel}</legend>
          <div className="mt-4 flex flex-wrap gap-3">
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
          <input name="based_in" required maxLength={200} placeholder={t.fBasedInHint} className={field} />
        </label>
        <label className={label}>
          {t.fRole}
          <input name="role" maxLength={200} className={field} />
        </label>

        <div className="mt-4 sm:col-span-2">{step("02", t.stepStory)}</div>
        <label className={label}>
          {t.fRoom}
          <select name="room" defaultValue="" className={select}>
            <option value="" className="bg-[#0B1526]">{t.choose}</option>
            {t.rooms.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#0B1526]">{o.label}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          {t.fLanguage}
          <select name="interview_language" defaultValue={locale} className={select}>
            {interviewLanguages[locale].map((o) => (
              <option key={o.value} value={o.value} className="bg-[#0B1526]">{o.label}</option>
            ))}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          {t.fStory}
          <textarea name="story" required rows={3} maxLength={4000} placeholder={t.fStoryHint} className={area} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          {t.fLink}
          <input name="link" type="url" inputMode="url" maxLength={500} placeholder={t.fLinkHint} className={field} />
        </label>

        <div className="mt-4 sm:col-span-2">{step("03", t.whyHeading)}</div>
        <label className={label}>
          {t.fPain}
          <textarea name="pain" rows={3} maxLength={2000} placeholder={t.fPainHint} className={area} />
        </label>
        <label className={label}>
          {t.fImpact}
          <textarea name="impact" rows={3} maxLength={2000} placeholder={t.fImpactHint} className={area} />
        </label>
        <label className={label}>
          {t.fLesson}
          <textarea name="lesson" rows={3} maxLength={2000} placeholder={t.fLessonHint} className={area} />
        </label>
        <label className={label}>
          {t.fAngle}
          <textarea name="angle" rows={3} maxLength={2000} placeholder={t.fAngleHint} className={area} />
        </label>

        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Company website
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mt-2 flex flex-col gap-5 border-t border-paper/10 pt-8 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-relaxed text-paper/45">{t.privacy}</p>
          <button
            type="submit"
            disabled={status === "sending"}
            className="shrink-0 bg-accent-soft px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.25em] text-[#070E1A] transition-colors hover:bg-paper disabled:opacity-60"
          >
            {status === "sending" ? t.sending : t.submit}
          </button>
        </div>
        {(problem || status === "error") && (
          <p role="alert" className="text-sm text-accent-soft sm:col-span-2">{problem ?? t.error}</p>
        )}
      </div>
    </form>
  );
}
