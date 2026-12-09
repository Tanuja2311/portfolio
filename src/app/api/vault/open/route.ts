import { NextResponse, after } from "next/server";
import { readLinkToken, grantAccess } from "@/lib/vault";
import { isBlocked } from "@/lib/vault-store";
import { notifyOwner, seenFrom } from "@/lib/vault-notify";
import { FULL_CASES } from "@/content/vault";

// Personal links from the access email land here: check the signature and the removed list,
// set the visitor's own cookie, tell the owner who opened it, then go to the case study.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const to = url.searchParams.get("to") ?? "";
  const m = to.match(/^\/work\/([a-z0-9-]+)\/full$/);
  const dest = new URL(m ? to : "/", url.origin);
  const link = readLinkToken(url.searchParams.get("t") ?? "");

  if (!link) dest.searchParams.set("link", "expired");
  else if (await isBlocked(link.email)) dest.searchParams.set("link", "removed");
  else {
    await grantAccess(link.email);
    const project = (m && FULL_CASES[m[1]]?.title) || "the case study";
    const seen = seenFrom(req.headers, url.origin);
    after(() => notifyOwner({ event: "opened", who: link.email, project, seen }));
  }
  return NextResponse.redirect(dest, { status: 303 });
}
