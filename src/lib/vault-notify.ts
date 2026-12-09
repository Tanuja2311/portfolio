import { sendEmail } from "./send-email";
import { revokeSig } from "./vault";
import { canRevokeInstantly } from "./vault-store";

// Heads-up emails to the site owner about who asks for and opens the full case studies.
// Sent to the address in the VAULT_NOTIFY env variable; nothing is sent if it isn't set.

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Seen = { origin: string; place?: string; device?: string };

export function seenFrom(h: Headers, origin: string): Seen {
  const city = h.get("x-vercel-ip-city"), country = h.get("x-vercel-ip-country");
  const place = [city && decodeURIComponent(city), country].filter(Boolean).join(", ") || undefined;
  const ua = h.get("user-agent") ?? "";
  const os = /iPhone|iPad/.test(ua) ? "iPhone/iPad" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "";
  const br = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "";
  return { origin, place, device: [br, os].filter(Boolean).join(" on ") || undefined };
}

function when() {
  return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
}

export async function notifyOwner(opts: { event: "requested" | "opened"; who: string; project: string; seen: Seen }) {
  const to = process.env.VAULT_NOTIFY;
  if (!to) return;
  const { event, who, project, seen } = opts;
  const isPw = who === "password";
  const name = isPw ? "Someone with the shared password" : who;
  const subject = isPw
    ? `Someone opened the full ${project} case study with the password`
    : event === "requested" ? `${who} asked for the full ${project} case study` : `${who} opened the full ${project} case study`;

  const sig = isPw ? null : revokeSig(who);
  const revokeUrl = sig ? `${seen.origin}/api/vault/revoke?e=${encodeURIComponent(who)}&s=${sig}` : null;
  const facts = [["When", when()], ["Where", seen.place], ["Device", seen.device]].filter(([, v]) => v) as [string, string][];
  const what = event === "requested" ? "asked for access and was sent a personal link" : "just opened it";

  const removeText = isPw
    ? "Password visitors are anonymous. To cut them all off, change CASE_PASSWORD in Vercel."
    : canRevokeInstantly() ? `Remove their access: ${revokeUrl}` : `To remove their access, add ${who} to VAULT_BLOCKED in Vercel and redeploy.`;
  const removeHtml = isPw
    ? `<p style="color:#5c574f;font-size:13px">Password visitors are anonymous. To cut them all off, change <b>CASE_PASSWORD</b> in Vercel.</p>`
    : canRevokeInstantly()
      ? `<p style="margin:22px 0"><a href="${esc(revokeUrl!)}" style="background:#c4302b;color:#fff;padding:10px 18px;border-radius:9px;text-decoration:none;font-weight:bold">Remove their access</a></p>`
      : `<p style="color:#5c574f;font-size:13px">To remove their access, add <b>${esc(who)}</b> to <b>VAULT_BLOCKED</b> in Vercel and redeploy.</p>`;

  await sendEmail({
    to,
    subject,
    text: `${name} ${what}: the full ${project} case study.\n\n${facts.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${removeText}${isPw ? "" : "\n\nReply to this email to write to them."}`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#151515;max-width:520px">
<p><b>${esc(name)}</b> ${what}: the full <b>${esc(project)}</b> case study.</p>
<table style="font-size:14px;color:#3a3833">${facts.map(([k, v]) => `<tr><td style="padding:2px 14px 2px 0;color:#8a857c">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>
${removeHtml}${isPw ? "" : `<p style="color:#5c574f;font-size:13px">Reply to this email to write to them.</p>`}</div>`,
    replyTo: isPw ? undefined : who,
  }).catch(() => false);
}
