import type { Metadata } from "next";
import Link from "next/link";
import { CaseShell } from "@/components/case-2027/chrome";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const PLACES = [
  { href: "/work/rewards-and-recognition", title: "Rewards & Recognition", note: "13 years of one admin's diary, turned into a system" },
  { href: "/work/myrcloud", title: "MyRCloud", note: "A recruitment marketplace that replaced a Google Sheet" },
  { href: "/work/employee-dossier", title: "Employee Dossier", note: "Four sections, or twenty, on one page" },
  { href: "/work/urbanpark", title: "UrbanPark", note: "Designed around what homeowners fear" },
  { href: "/built-with-ai/wren-gala", title: "The Wren Gala", note: "Designed and shipped in under two weeks" },
  { href: "/side-quests", title: "Side Quests", note: "What I build on weekends" },
];

export default function NotFound() {
  return (
    <CaseShell>
      <header className="head wrap nf">
        <div className="eyebrow">404</div>
        <h1>This page <em>took a wrong turn.</em></h1>
        <p className="lede">The link might be old, or the page moved when the site got its 2027 design. Here&apos;s where the good stuff is.</p>
        <p className="nf-aside">(even Ferrari&apos;s strategists get one wrong sometimes)</p>
      </header>
      <section className="wrap nf-list" aria-label="Pages you might want">
        {PLACES.map((p) => (
          <Link key={p.href} href={p.href} className="nf-row">
            <b>{p.title}</b>
            <span>{p.note}</span>
            <i aria-hidden="true">→</i>
          </Link>
        ))}
        <Link href="/" className="btn-link nf-home">Back to the homepage</Link>
      </section>
    </CaseShell>
  );
}
