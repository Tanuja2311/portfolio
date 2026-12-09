// Sends email through Resend's HTTP API (no SDK needed).
// Needs RESEND_API_KEY, and VAULT_FROM set to an address on a domain verified in Resend,
// e.g. "Tanuja Bodas <hello@tanujabodas.com>".

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

export function emailConfigured() {
  return !!process.env.RESEND_API_KEY && !!process.env.VAULT_FROM;
}

export async function sendEmail(m: Mail): Promise<boolean> {
  if (!emailConfigured()) return false;
  const res = await fetch(`${process.env.RESEND_API_URL ?? "https://api.resend.com"}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.VAULT_FROM, to: [m.to], subject: m.subject, html: m.html, text: m.text, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}
