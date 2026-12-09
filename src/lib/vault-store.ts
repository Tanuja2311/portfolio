// The list of people whose access to the full case studies was removed.
// Two sources, both optional:
//   - VAULT_BLOCKED: comma-separated emails in Vercel env (needs a redeploy to change).
//   - Upstash Redis (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN): powers the
//     one-click "Remove access" button in notification emails, with no redeploy.

const KEY = "vault:blocked";
const cache = new Map<string, { v: boolean; t: number }>();

function redis() {
  // Vercel's Upstash integration may name these KV_REST_API_URL / KV_REST_API_TOKEN instead.
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

async function cmd(args: string[]): Promise<unknown> {
  const r = redis();
  if (!r) return null;
  const res = await fetch(r.url, { method: "POST", headers: { Authorization: `Bearer ${r.token}`, "Content-Type": "application/json" }, body: JSON.stringify(args), cache: "no-store" });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

export const canRevokeInstantly = () => !!redis();

export async function isBlocked(email: string): Promise<boolean> {
  const e = email.toLowerCase();
  const env = (process.env.VAULT_BLOCKED ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (env.includes(e)) return true;
  if (!redis()) return false;
  const hit = cache.get(e);
  if (hit && Date.now() - hit.t < 15_000) return hit.v;
  try {
    const v = (await cmd(["SISMEMBER", KEY, e])) === 1;
    cache.set(e, { v, t: Date.now() });
    return v;
  } catch {
    return false; // if the store is down, don't lock everyone out
  }
}

export async function setBlocked(email: string, blocked: boolean) {
  const e = email.toLowerCase();
  await cmd([blocked ? "SADD" : "SREM", KEY, e]);
  cache.set(e, { v: blocked, t: Date.now() });
}
