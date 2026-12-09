import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Password gate for the full, real-screens case study.
// One shared password lives in the CASE_PASSWORD env variable (set it in Vercel).
// The cookie holds an HMAC of the password, never the password itself, so
// changing CASE_PASSWORD logs everyone out.

export const VAULT_COOKIE = "tb_vault";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function token(): string | null {
  const pw = process.env.CASE_PASSWORD;
  if (!pw) return null;
  return createHmac("sha256", pw).update("tanujabodas.com/vault/v1").digest("hex");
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
  const t = token();
  if (!t) return false;
  const v = (await cookies()).get(VAULT_COOKIE)?.value;
  return !!v && same(v, t);
}

export async function grantAccess() {
  const t = token();
  if (!t) return;
  (await cookies()).set(VAULT_COOKIE, t, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}
