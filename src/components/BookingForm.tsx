"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { READERS_API, readersHeaders } from "@/lib/readers";
import { bookingCopy } from "@/data/speaking-booking";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "mt-2 w-full rounded-md border border-paper/20 bg-paper/[0.06] px-4 py-3 text-[15px] text-paper placeholder:text-paper/40 focus:border-accent-soft focus:outline-none focus:ring-1 focus:ring-accent-soft";
const label = "block text-sm font-medium text-paper/85";
const hint = "mt-1 block text-xs text-paper/50";

export default function BookingForm({ locale, source }: { locale: Locale; source: string }) {
  const t = bookingCopy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (get("company_website")) {
      setStatus("done"); // quiet trap for bots
      return;
    }
    const payload = {
      name: get("name"),
      email: get("email"),
      organization: get("organization"),
      role: get("role") || null,
      event_name: get("event_name") || null,
      event_date: get("event_date") || null,
      location: get("location") || null,
      format: get("format") || null,
      audience_size: get("audience_size") || null,
      topic: get("topic") || null,
      budget: get("budget") || null,
      message: get("message"),
      locale,
      source_path: source.slice(0, 300),
    };
    if (!payload.name || !payload.email || !payload.organization || !payload.message) {
      setProblem(t.required);
      return;
    }
    if (payload.message.length < 10) {
      setProblem(t.tooShort);
      return;
    }
    setProblem(null);
    setStatus("sending");
    try {
      const res = await fetch(`${READERS_API}/speaking_requests`, {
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

  const select = (name: string, text: string, options: { value: string; label: string }[], extra?: string) => (
    <label className={label}>
      {text}
      <select name={name} defaultValue="" className={field}>
        <option value="" className="text-ink">{t.choose}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-ink">
            {o.label}
          </option>
        ))}
      </select>
      {extra && <span className={hint}>{extra}</span>}
    </label>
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
        {t.fOrg}
        <input name="organization" required autoComplete="organization" maxLength={200} className={field} />
      </label>
      <label className={label}>
        {t.fRole}
        <input name="role" autoComplete="organization-title" maxLength={200} className={field} />
      </label>
      <label className={label}>
        {t.fEvent}
        <input name="event_name" maxLength={200} className={field} />
      </label>
      <label className={label}>
        {t.fDate}
        <input name="event_date" maxLength={100} className={field} />
        <span className={hint}>{t.fDateHint}</span>
      </label>
      <label className={label}>
        {t.fLocation}
        <input name="location" maxLength={200} className={field} />
        <span className={hint}>{t.fLocationHint}</span>
      </label>
      {select("format", t.fFormat, t.formatOptions)}
      {select("audience_size", t.fAudience, t.audienceOptions)}
      {select("topic", t.fTopic, t.topicOptions)}
      <div className="sm:col-span-2">{select("budget", t.fBudget, t.budgetOptions, t.fBudgetHint)}</div>
      <label className={`${label} sm:col-span-2`}>
        {t.fMessage}
        <textarea name="message" required rows={5} maxLength={4000} className={field} />
        <span className={hint}>{t.fMessageHint}</span>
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
          className="rounded-md bg-accent-soft px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p className="mt-4 text-xs text-paper/50">{t.privacy}</p>
      </div>
    </form>
  );
}
