import { readFile } from "node:fs/promises";
import path from "node:path";
import { isUnlocked } from "@/lib/vault";

// Serves files from /private/vault only to visitors who unlocked the vault.
const ROOT = path.join(process.cwd(), "private", "vault");
const TYPES: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".mp4": "video/mp4" };

export async function GET(_req: Request, ctx: RouteContext<"/api/vault/[...path]">) {
  if (!(await isUnlocked())) return new Response("Locked", { status: 401 });
  const parts = (await ctx.params).path;
  const file = path.normalize(path.join(ROOT, ...parts));
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!file.startsWith(ROOT + path.sep) || !type) return new Response("Not found", { status: 404 });
  try {
    const body = await readFile(file);
    return new Response(body, { headers: { "Content-Type": type, "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
