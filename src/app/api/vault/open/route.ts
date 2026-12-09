import { NextResponse } from "next/server";
import { readLinkToken, grantAccess } from "@/lib/vault";

// Personal links from the access email land here: check the signature, set the cookie, go to the case study.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const to = url.searchParams.get("to") ?? "";
  const safeTo = /^\/work\/[a-z0-9-]+\/full$/.test(to) ? to : "/";
  const ok = readLinkToken(url.searchParams.get("t") ?? "");
  if (ok) await grantAccess();
  const dest = new URL(safeTo, url.origin);
  if (!ok) dest.searchParams.set("link", "expired");
  return NextResponse.redirect(dest, { status: 303 });
}
