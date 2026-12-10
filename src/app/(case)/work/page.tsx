import type { Metadata } from "next";
import Link from "next/link";
import { CaseShell } from "@/components/case-2027/chrome";
import { CaseCover, type Kind } from "@/components/case-2027/covers";

const DESCRIPTION = "Selected work by Tanuja Bodas: enterprise HR, a recruitment marketplace, a driveway rental platform and a charity gala website.";

export const metadata: Metadata = {
  title: "Work",
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: { type: "website", url: "/work", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

const WORK: { title: string; tag: string; headline: string; href: string; cover: Kind }[] = [
  { title: "Rewards & Recognition", tag: "ZingHR · Enterprise HR", headline: "Turned 13 years of one admin's diary into a system anyone can run.", href: "/work/rewards-and-recognition", cover: "rewards" },
  { title: "MyRCloud", tag: "Recruitment marketplace", headline: "Recruitment marketplace replacing Google Sheets for 600+ partners.", href: "/work/myrcloud", cover: "myrcloud" },
  { title: "Employee Dossier", tag: "Enterprise HR · Redesign", headline: "Redesigned ZingHR's employee record into a single, scannable page.", href: "/work/employee-dossier", cover: "dossier" },
  { title: "UrbanPark", tag: "Marketplace · MS thesis", headline: "A driveway rental platform designed around what homeowners actually fear.", href: "/work/urbanpark", cover: "urbanpark" },
  { title: "The Wren Gala", tag: "Designed and built · Client", headline: "A charity gala website, designed and shipped in under two weeks.", href: "/built-with-ai/wren-gala", cover: "wren" },
];

export default function Work() {
  return (
    <CaseShell>
      <header className="head wrap">
        <div className="eyebrow">Selected work</div>
        <h1>Five problems, <em>five systems.</em></h1>
        <p className="lede">Enterprise HR, a recruitment marketplace, a two-sided rental platform and a website shipped in under two weeks.</p>
      </header>
      <section className="wrap worklist" aria-label="Case studies">
        {WORK.map((w, i) => (
          <Link key={w.href} href={w.href} className="card wcard reveal">
            <div className="wtext">
              <div className="wmeta"><span className="wn">0{i + 1}</span><b>{w.title}</b><span className="wtag">{w.tag}</span></div>
              <h2>{w.headline}</h2>
              <span className="wmore">Read case study →</span>
            </div>
            <div className="wcover"><CaseCover kind={w.cover} card /></div>
          </Link>
        ))}
      </section>
    </CaseShell>
  );
}
