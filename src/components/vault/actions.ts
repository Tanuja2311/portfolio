"use server";

import { headers } from "next/headers";
import { passwordMatches, grantAccess, makeLinkToken } from "@/lib/vault";
import { sendEmail, emailConfigured } from "@/lib/send-email";

export type UnlockState = { ok: boolean; error?: string };
export type RequestState = { sent: boolean; email?: string; error?: string };

const OWNER = process.env.VAULT_NOTIFY ?? "tanuja375@gmail.com";
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function unlock(_: UnlockState, form: FormData): Promise<UnlockState> {
  const pw = String(form.get("password") ?? "");
  if (!passwordMatches(pw)) {
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return { ok: false, error: "That's not it. Check the password I sent you." };
  }
  await grantAccess();
  return { ok: true };
}

export async function requestAccess(_: RequestState, form: FormData): Promise<RequestState> {
  if (String(form.get("company_website") ?? "")) return { sent: true }; // honeypot: bots fill it, people don't see it
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const slug = String(form.get("slug") ?? "");
  const project = String(form.get("project") ?? "the case study");
  if (!EMAIL_RE.test(email) || email.length > 200) return { sent: false, error: "That email doesn't look right." };
  if (!/^[a-z0-9-]+$/.test(slug)) return { sent: false, error: "Something went wrong. Try again?" };
  if (!emailConfigured()) return { sent: false, error: "Email isn't switched on yet. Write to me at tanuja375@gmail.com and I'll send the link." };

  const token = makeLinkToken(email);
  if (!token) return { sent: false, error: "Email isn't switched on yet. Write to me at tanuja375@gmail.com and I'll send the link." };

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "tanujabodas.com";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const link = `${proto}://${host}/api/vault/open?t=${encodeURIComponent(token)}&to=${encodeURIComponent(`/work/${slug}/full`)}`;

  const ok = await sendEmail({
    to: email,
    subject: `Your link to the full ${project} case study`,
    text: `Hi,\n\nThanks for asking. Here's your personal link to the full ${project} case study, with the real screens:\n\n${link}\n\nIt works for 30 days. Please don't share it; the screens are shown with ZingHR's permission.\n\nIf anything in there sparks a question, just reply to this email.\n\nTanuja\ntanujabodas.com`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#151515;max-width:520px">
<p>Hi,</p>
<p>Thanks for asking. Here's your personal link to the full <b>${esc(project)}</b> case study, with the real screens:</p>
<p style="margin:26px 0"><a href="${esc(link)}" style="background:#2a48d4;color:#ffffff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">Open the case study</a></p>
<p style="color:#5c574f;font-size:13px">It works for 30 days. Please don't share it; the screens are shown with ZingHR's permission.</p>
<p>If anything in there sparks a question, just reply to this email.</p>
<p>Tanuja<br><a href="https://tanujabodas.com" style="color:#2a48d4">tanujabodas.com</a></p></div>`,
    replyTo: OWNER,
  });
  if (!ok) return { sent: false, error: "The email didn't go through. Try again, or write to me at tanuja375@gmail.com." };

  // Heads-up for Tanuja. Not awaited on failure: the visitor already has their link.
  await sendEmail({
    to: OWNER,
    subject: `${email} asked for the full ${project} case study`,
    text: `${email} just requested the full ${project} case study and was sent a personal link.\n\nReply to this email to write to them directly.`,
    html: `<p style="font-family:Arial,sans-serif;font-size:15px"><b>${esc(email)}</b> just requested the full <b>${esc(project)}</b> case study and was sent a personal link.</p><p style="font-family:Arial,sans-serif;font-size:13px;color:#5c574f">Reply to this email to write to them directly.</p>`,
    replyTo: email,
  }).catch(() => false);

  return { sent: true, email };
}
