import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { isBlocked } from "./vault-store";

// Access to the full, real-screens case studies.
// Two ways in:
//   1. A personal link emailed to the visitor (signed, expires in 30 days).
//   2. The shared password in CASE_PASSWORD (for people the owner sends it to directly).
// Either way the visitor gets their own signed cookie naming who they are
// (their email, or "password"), so one person's access can be removed on its own.
// Tokens are signed with VAULT_SECRET (falls back to CASE_PASSWORD); changing it logs everyone out.

export const VAULT_COOKIE = "tb_vault";
export const PASSWORD_ID = "password";
const DAY = 60 * 60 * 24;
const ACCESS_DAYS = 30;

function secret(): string | null {
  return process.env.VAULT_SECRET || process.env.CASE_PASSWORD || null;
}
export function sign(data: string): string | null {
  const s = secret();
  return s ? createHmac("sha256", s).update(data).digest("base64url") : null;
}
export function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function pack(kind: string, payload: object): string | null {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = sign(`${kind}.${body}`);
  return sig ? `${body}.${sig}` : null;
}
function unpack(kind: string, token: string): { e: string; x: number } | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const want = sign(`${kind}.${body}`);
  if (!want || !same(sig, want)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (typeof p.e !== "string" || typeof p.x !== "number" || p.x < Date.now() / 1000) return null;
    return p;
  } catch {
    return null;
  }
}

export function passwordMatches(input: string): boolean {
  const pw = process.env.CASE_PASSWORD;
  return !!pw && same(input.trim(), pw);
}

export type Viewer = { status: "in"; id: string } | { status: "out" } | { status: "removed" };

/** Who is viewing, if anyone. Checks the signature, the expiry and the removed list. */
export async function viewer(): Promise<Viewer> {
  const raw = (await cookies()).get(VAULT_COOKIE)?.value;
  const s = raw ? unpack("session", raw) : null;
  if (!s) return { status: "out" };
  if (s.e !== PASSWORD_ID && (await isBlocked(s.e))) return { status: "removed" };
  return { status: "in", id: s.e };
}
export async function isUnlocked() {
  return (await viewer()).status === "in";
}

export async function grantAccess(id: string) {
  const t = pack("session", { e: id.toLowerCase(), x: Math.floor(Date.now() / 1000) + ACCESS_DAYS * DAY });
  if (!t) return;
  (await cookies()).set(VAULT_COOKIE, t, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: ACCESS_DAYS * DAY });
}

/** A personal link token: who it was sent to, and when it expires. */
export function makeLinkToken(email: string): string | null {
  return pack("link", { e: email, x: Math.floor(Date.now() / 1000) + ACCESS_DAYS * DAY });
}
export function readLinkToken(token: string): { email: string } | null {
  const p = unpack("link", token);
  return p ? { email: p.e } : null;
}

/** Signature for the owner's "Remove access" link for one email. */
export function revokeSig(email: string) {
  return sign(`revoke.${email.toLowerCase()}`);
}
