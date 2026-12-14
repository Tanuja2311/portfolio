"use server";

import { headers } from "next/headers";
import { sendEmail, emailConfigured } from "@/lib/send-email";

// "Drop a message": emails the site owner (CONTACT_TO, falling back to VAULT_NOTIFY)
// with reply-to set to the visitor, so hitting reply in the inbox answers them.

export type DmState = { sent: boolean; error?: string; field?: "message" | "email" | "phone" };

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,22}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendDm(_: DmState, form: FormData): Promise<DmState> {
  // Bots: they fill the hidden field, or submit faster than a person can type.
  if (String(form.get("website") ?? "")) return { sent: true };
  const opened = Number(form.get("t") ?? 0);
  if (!opened || Date.now() - opened < 2500) return { sent: false, error: "That was quick. Give it another go?" };

  const message = String(form.get("message") ?? "").trim();
  const name = String(form.get("name") ?? "").trim().slice(0, 80);
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const phone = String(form.get("phone") ?? "").trim();
  const page = String(form.get("page") ?? "").slice(0, 200);

  if (message.length < 2) return { sent: false, error: "Say a little something first.", field: "message" };
  if (message.length > 3000) return { sent: false, error: "That's a lot of yapping. Keep it under 3,000 characters?", field: "message" };
  if (!EMAIL_RE.test(email) || email.length > 200) return { sent: false, error: "I need an email to reply to.", field: "email" };
  if (phone && !PHONE_RE.test(phone)) return { sent: false, error: "That phone number doesn't look right.", field: "phone" };

  const to = process.env.CONTACT_TO || process.env.VAULT_NOTIFY;
  if (!emailConfigured() || !to) return { sent: false, error: "Messages aren't switched on yet. Use the “say hey” link for now." };

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const city = h.get("x-vercel-ip-city"), country = h.get("x-vercel-ip-country");
  const place = [city && decodeURIComponent(city), country].filter(Boolean).join(", ");
  const digits = phone.replace(/[^\d+]/g, "");
  const wa = digits.replace(/^\+/, "");
  const who = name || email;
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";

  const rows: [string, string][] = [
    ["From", name ? `${name} <${email}>` : email],
    ...(phone ? [["Phone", phone] as [string, string]] : []),
    ["Sent from", `${host}${page}`],
    ["When", when],
    ...(place ? [["Where", place] as [string, string]] : []),
  ];

  const ok = await sendEmail({
    to,
    replyTo: email,
    subject: `New message from ${who}`,
    text: `${message}\n\n---\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}${phone ? `\nCall: tel:${digits}\nWhatsApp: https://wa.me/${wa}` : ""}\n\nReply to this email to answer them.`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#151515;max-width:560px">
<p style="white-space:pre-wrap;margin:0 0 20px;padding:16px 18px;background:#f6f3ec;border-radius:12px">${esc(message)}</p>
<table style="font-size:14px;color:#3a3833">${rows.map(([k, v]) => `<tr><td style="padding:2px 14px 2px 0;color:#8a857c">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>
<p style="margin:20px 0 0">
<a href="mailto:${esc(email)}" style="background:#2a48d4;color:#fff;padding:10px 16px;border-radius:9px;text-decoration:none;font-weight:bold;margin-right:8px">Email them</a>
${phone ? `<a href="tel:${esc(digits)}" style="background:#151515;color:#fff;padding:10px 16px;border-radius:9px;text-decoration:none;font-weight:bold;margin-right:8px">Call</a><a href="https://wa.me/${esc(wa)}" style="background:#1f8a5b;color:#fff;padding:10px 16px;border-radius:9px;text-decoration:none;font-weight:bold">WhatsApp</a>` : ""}
</p>
<p style="color:#8a857c;font-size:13px;margin-top:18px">Hitting reply answers them directly.</p></div>`,
  });
  if (!ok) return { sent: false, error: "It didn't go through. Try again in a minute?" };
  return { sent: true };
}
