"use client";

// Shown if something on a page throws while rendering. Retry re-fetches and re-renders the page.
import { useEffect } from "react";
import Link from "next/link";
import { CaseShell } from "@/components/case-2027/chrome";

export default function Error({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <CaseShell>
      <header className="head wrap nf">
        <div className="eyebrow">Something broke</div>
        <h1>Not on purpose, <em>promise.</em></h1>
        <p className="lede">This page hit an error while loading. Trying again usually fixes it.</p>
        <div className="btnrow">
          <button type="button" className="btn-link" onClick={() => unstable_retry()}>Try again</button>
          <Link className="btn-link ghost" href="/">Back to the homepage</Link>
        </div>
      </header>
    </CaseShell>
  );
}
