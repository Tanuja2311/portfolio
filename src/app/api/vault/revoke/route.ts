import { revokeSig, same } from "@/lib/vault";
import { setBlocked, isBlocked, canRevokeInstantly } from "@/lib/vault-store";

// The owner's "Remove access" link from a notification email.
// GET only shows a confirm button (email scanners open links on their own);
// the POST from that button is what removes or restores access.

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function page(title: string, body: string, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f2eee6;font:16px/1.55 system-ui,sans-serif;color:#151515}main{max-width:460px;margin:24px;background:#fbf8f1;border:1px solid #d3ccbf;border-radius:22px;padding:34px}h1{font-size:26px;margin:0 0 10px}p{color:#5c574f}button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:12px 20px;cursor:pointer;color:#fff;background:#c4302b}button.ok{background:#151515}</style></head><body><main>${body}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

function check(url: URL) {
  const e = (url.searchParams.get("e") ?? "").toLowerCase();
  const s = url.searchParams.get("s") ?? "";
  const want = e ? revokeSig(e) : null;
  return want && s && same(s, want) ? e : null;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const e = check(url);
  if (!e) return page("Link not valid", "<h1>This link isn't valid.</h1><p>It may have been copied wrongly.</p>", 400);
  if (!canRevokeInstantly()) return page("Remove access", `<h1>One more step</h1><p>Instant removal isn't set up yet. Add <b>${esc(e)}</b> to <b>VAULT_BLOCKED</b> in Vercel and redeploy.</p>`);
  const blocked = await isBlocked(e);
  return page("Remove access", blocked
    ? `<h1>${esc(e)} can't view it.</h1><p>Their access was already removed.</p><form method="post" action="?${url.searchParams}"><input type="hidden" name="do" value="restore"><button class="ok">Give access back</button></form>`
    : `<h1>Remove access for ${esc(e)}?</h1><p>Their link and any open session will stop working within 15 seconds.</p><form method="post" action="?${url.searchParams}"><input type="hidden" name="do" value="remove"><button>Remove access</button></form>`);
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const e = check(url);
  if (!e || !canRevokeInstantly()) return page("Link not valid", "<h1>This link isn't valid.</h1>", 400);
  const restore = String((await req.formData()).get("do")) === "restore";
  await setBlocked(e, !restore);
  return page("Done", restore ? `<h1>Access restored.</h1><p>${esc(e)} can view it again.</p>` : `<h1>Access removed.</h1><p>${esc(e)} can no longer view it. Changed your mind? Open the link from the email again.</p>`);
}
