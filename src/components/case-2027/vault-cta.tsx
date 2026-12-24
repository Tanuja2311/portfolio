"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

const HREF = "/work/rewards-and-recognition/full";

/** The door to the gated full version. "top" sits under the cover, "end" closes the case study. */
export function VaultCta({ place }: { place: "top" | "end" }) {
  const top = place === "top";
  return (
    <aside className={`vault-cta ${place}`} aria-label="Full version with real screens">
      <div className="vc-copy">
        <div className="vc-lab"><span aria-hidden="true">🔒</span> Full version · real screens</div>
        <p className="vc-title">
          {top ? <>Every screen here is blurred or recreated. <em>Want the real ones?</em></> : <>That was the story. <em>Now see the product.</em></>}
        </p>
        <p className="vc-sub">A clickable tour of the core flow and 12 real screens from the shipped product, shared with ZingHR&apos;s permission. Leave your email and you&apos;ll get a personal link instantly.</p>
      </div>
      <Link href={HREF} className="vc-btn" onClick={() => track("vault_cta_click", { place })}>
        See the real screens <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
