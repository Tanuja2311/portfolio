import type { Metadata } from "next";
import { CaseShell } from "@/components/case-2027/chrome";

const DESCRIPTION = "Resume of Tanuja Bodas, senior product designer and builder. Open to work and available to join immediately.";

export const metadata: Metadata = {
  title: "Resume",
  description: DESCRIPTION,
  alternates: { canonical: "/resume" },
  openGraph: { type: "website", url: "/resume", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

export default function Resume() {
  return (
    <CaseShell>
      <header className="head wrap resume-head">
        <div className="eyebrow">Resume</div>
        <h1>The short <em>version.</em></h1>
        <div className="btnrow">
          <a className="btn-link" href="/resume.pdf" download>Download PDF ↓</a>
          <a className="btn-link ghost" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a>
        </div>
      </header>
      <section className="wrap resume-doc" aria-label="Resume">
        <object data="/resume.pdf#view=FitH" type="application/pdf" aria-label="Tanuja Bodas resume">
          <p className="body">Your browser can&apos;t show the PDF here. <a href="/resume.pdf">Open the resume PDF</a> instead.</p>
        </object>
      </section>
    </CaseShell>
  );
}
