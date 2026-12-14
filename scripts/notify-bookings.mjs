// Emails each new speaking request, Kontroversia story, recording booking, and signed release to Jacques, then marks it notified.
// Runs on a schedule from .github/workflows/notify-bookings.yml.
// Env: RESEND_API_KEY, SUPABASE_SERVICE_ROLE_KEY, optional NOTIFY_TO.

const API = "https://fuhpnwlootiuxvrwnfch.supabase.co/rest/v1";
const FROM = "jacquesmjean.com <engage@jacquesmjean.com>";
const TO = (process.env.NOTIFY_TO || "jacques.jean@techfides.com").split(",").map((s) => s.trim());
const { RESEND_API_KEY, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!RESEND_API_KEY || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("Need RESEND_API_KEY and SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
const db = { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json" };

const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);


const CT = "America/Chicago";
const fmt = (iso, tz) =>
  new Date(iso).toLocaleString("en-US", { timeZone: tz, weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
const gstamp = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function calendarLinks(r, iso) {
  const start = new Date(iso);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const title = `Kontroversia recording with ${r.name}`;
  const details = `Kontroversia recording, about 60 minutes. ${r.format === "in-person" ? `In person${r.city ? ` in ${r.city}` : ""}.` : "Remote, on video."}${r.phone ? ` Phone/WhatsApp: ${r.phone}.` : ""}`;
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${gstamp(start)}/${gstamp(end)}&details=${encodeURIComponent(details)}&add=${encodeURIComponent(r.email)}`;
  const outlook = `https://outlook.office.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(title)}&startdt=${encodeURIComponent(start.toISOString())}&enddt=${encodeURIComponent(end.toISOString())}&body=${encodeURIComponent(details)}&to=${encodeURIComponent(r.email)}`;
  return { google, outlook };
}

const sources = [
  {
    table: "speaking_requests",
    title: "New speaking request",
    subject: (r) => `Speaking request: ${r.organization}${r.event_date ? ` (${r.event_date})` : ""}`,
    body: "message",
    fields: (r) => [
      ["Name", r.name], ["Email", r.email], ["Organization", r.organization], ["Role", r.role],
      ["Event", r.event_name], ["Date", r.event_date], ["Location", r.location], ["Format", r.format],
      ["Audience", r.audience_size], ["Topic", r.topic], ["Budget", r.budget],
    ],
  },
  {
    table: "guest_releases",
    filter: "&signed_at=not.is.null",
    title: "A Kontroversia guest signed the release",
    subject: (r) => `Release signed: ${r.signed_name}${r.episode ? ` (${r.episode})` : ""}`,
    body: "episode",
    replyTo: (r) => r.guest_email,
    fields: (r) => [
      ["Guest", r.guest_name], ["Signed as", r.signed_name], ["Signed", fmt(r.signed_at, CT)],
      ["Anonymous", r.anonymous ? "Yes, wants no name or identifying details" : "No"],
      ["Episode", r.episode], ["Recording", [r.recording_date, r.recording_place].filter(Boolean).join(", ")],
      ["Signed copy", `https://jacquesmjean.com/podcast/release/?t=${r.token}`],
      ["All releases", "https://jacquesmjean.com/podcast/releases/"],
    ],
  },
  {
    table: "recording_requests",
    title: "Kontroversia guest picked recording times",
    subject: (r) => `Kontroversia recording: ${r.name}, ${fmt(r.slot1, CT)}`,
    body: "topic",
    fields: (r) => [
      ["Guest", r.name], ["Email", r.email], ["Phone / WhatsApp", r.phone],
      ["Format", r.format === "in-person" ? `In person${r.city ? `, ${r.city}` : ""}` : "Remote, on video"],
      ["Guest time zone", r.timezone], ["Invite ref", r.ref], ["Notes", r.notes],
      ["Guest release", r.release_accepted ? `Accepted on the invite page (version ${r.release_version}, ${fmt(r.created_at, CT)})` : "Not accepted"],
    ],
    extraHtml: (r) => {
      const slots = [r.slot1, r.slot2, r.slot3].filter(Boolean);
      return `<h3 style="font-family:Georgia,serif;margin-top:20px">Pick one, it lands on your calendar and invites ${esc(r.name)}</h3>
<table cellpadding="8" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${slots.map((iso, i) => {
  const l = calendarLinks(r, iso);
  return `<tr><td><b>Option ${i + 1}</b></td><td>${esc(fmt(iso, CT))}${r.timezone && r.timezone !== CT ? `<br><span style="color:#666">${esc(fmt(iso, r.timezone))} for the guest</span>` : ""}</td><td><a href="${l.google}">Google Calendar</a> &nbsp;·&nbsp; <a href="${l.outlook}">Outlook</a></td></tr>`;
}).join("\n")}
</table>`;
    },
    extraText: (r) =>
      [r.slot1, r.slot2, r.slot3].filter(Boolean).map((iso, i) => `Option ${i + 1}: ${fmt(iso, CT)}\n  Google: ${calendarLinks(r, iso).google}\n  Outlook: ${calendarLinks(r, iso).outlook}`).join("\n"),
  },
  {
    table: "guest_requests",
    title: "New Kontroversia story",
    subject: (r) =>
      `Kontroversia ${r.kind === "nominate" ? "nomination" : "guest request"}: ${r.guest_name || r.name} (${r.based_in})`,
    body: "story",
    fields: (r) => [
      ["Type", r.kind === "nominate" ? "Nominating someone" : "Wants to be interviewed"],
      ["From", r.name], ["Email", r.email], ["Guest", r.guest_name], ["Based in", r.based_in],
      ["Role", r.role], ["Room", r.room], ["Interview language", r.interview_language],
      ["Link", r.link], ["The pain", r.pain], ["The impact", r.impact],
      ["What the world can learn", r.lesson], ["Why Kontroversia", r.angle],
    ],
  },
];

for (const src of sources) {
  const res = await fetch(`${API}/${src.table}?notified_at=is.null${src.filter ?? ""}&order=created_at.asc&limit=20`, { headers: db });
  if (!res.ok) throw new Error(`Read ${src.table} failed: ${res.status} ${await res.text()}`);
  const rows = await res.json();
  console.log(`${src.table}: ${rows.length} new`);
  for (const r of rows) {
    const lines = [...src.fields(r), ["Language", r.locale], ["Page", r.source_path], ["Received", r.created_at]].filter(([, v]) => v);
    const html = `<h2 style="font-family:Georgia,serif">${esc(src.title)}</h2>
<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${lines.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("\n")}
</table>
${src.extraHtml ? src.extraHtml(r) : ""}
${r[src.body] ? `<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #C9A96E;padding-left:12px">${esc(r[src.body])}</p>` : ""}
${r.name ? `<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to answer ${esc(r.name)} directly.</p>` : ""}`;
    const text = `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}${src.extraText ? `\n\n${src.extraText(r)}` : ""}\n\n${r[src.body] ?? ""}`;
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: TO, ...((src.replyTo ? src.replyTo(r) : r.email) ? { reply_to: src.replyTo ? src.replyTo(r) : r.email } : {}), subject: src.subject(r), html, text }),
    });
    if (!send.ok) {
      console.error(`Email failed for ${src.table} ${r.id}: ${send.status} ${await send.text()}`);
      continue;
    }
    const mark = await fetch(`${API}/${src.table}?id=eq.${r.id}`, {
      method: "PATCH", headers: { ...db, Prefer: "return=minimal" },
      body: JSON.stringify({ notified_at: new Date().toISOString() }),
    });
    console.log(`Notified ${src.table} ${r.id}: ${mark.ok ? "marked" : `mark failed ${mark.status}`}`);
  }
}
