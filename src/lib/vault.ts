import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Access to the full, real-screens case studies.
// Two ways in:
//   1. The shared password in CASE_PASSWORD (for people Tanuja sends it to).
//   2. A personal link emailed to the visitor (signed, expires in 30 days).
// Both end in the same httpOnly cookie. Tokens are signed with VAULT_SECRET
// (falls back to CASE_PASSWORD), so rotating the secret logs everyone out.

export const VAULT_COOKIE = "tb_vault";
const DAY = 60 * 60 * 24;
const ACCESS_DAYS = 30;

function secret(): string | null {
  return process.env.VAULT_SECRET || process.env.CASE_PASSWORD || null;
}
function sign(data: string): string | null {
  const s = secret();
  return s ? createHmac("sha256", s).update(data).digest("base64url") : null;
}
function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function passwordMatches(input: string): boolean {
  const pw = process.env.CASE_PASSWORD;
  return !!pw && same(input.trim(), pw);
}

export async function isUnlocked(): Promise<boolean> {
  const t = sign("tanujabodas.com/vault/v1");
  if (!t) return false;
  const v = (await cookies()).get(VAULT_COOKIE)?.value;
  return !!v && same(v, t);
}

export async function grantAccess() {
  const t = sign("tanujabodas.com/vault/v1");
  if (!t) return;
  (await cookies()).set(VAULT_COOKIE, t, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_DAYS * DAY,
  });
}

/** A personal link token: who it was sent to, and when it expires. */
export function makeLinkToken(email: string): string | null {
  const body = Buffer.from(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + ACCESS_DAYS * DAY })).toString("base64url");
  const sig = sign(`link.${body}`);
  return sig ? `${body}.${sig}` : null;
}

export function readLinkToken(token: string): { email: string } | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const want = sign(`link.${body}`);
  if (!want || !same(sig, want)) return null;
  try {
    const { e, x } = JSON.parse(Buffer.from(body, "base64url").toString());
    if (typeof e !== "string" || typeof x !== "number" || x < Date.now() / 1000) return null;
    return { email: e };
  } catch {
    return null;
  }
}
