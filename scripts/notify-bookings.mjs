// Emails each new speaking request and Kontroversia story to Jacques, then marks it notified.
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
  const res = await fetch(`${API}/${src.table}?notified_at=is.null&order=created_at.asc&limit=20`, { headers: db });
  if (!res.ok) throw new Error(`Read ${src.table} failed: ${res.status} ${await res.text()}`);
  const rows = await res.json();
  console.log(`${src.table}: ${rows.length} new`);
  for (const r of rows) {
    const lines = [...src.fields(r), ["Language", r.locale], ["Page", r.source_path], ["Received", r.created_at]].filter(([, v]) => v);
    const html = `<h2 style="font-family:Georgia,serif">${esc(src.title)}</h2>
<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${lines.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("\n")}
</table>
<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #C9A96E;padding-left:12px">${esc(r[src.body])}</p>
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to answer ${esc(r.name)} directly.</p>`;
    const text = `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${r[src.body]}`;
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: TO, reply_to: r.email, subject: src.subject(r), html, text }),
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
