"use client";

// Shared pieces for 2027 case study pages: nav with reading progress, scroll reveals,
// the "Do not open" case file, the next-project link and the footer with the cup ring.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import "./case-2027.css";
import { CoffeeRing } from "@/components/coffee-ring";

const CALENDLY = "https://calendly.com/tanuja375/30min";

export function CaseShell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Reading progress bar
    const bar = el.querySelector<HTMLElement>(".progress");
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    // Reveal blocks as they enter the view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15 },
    );
    el.querySelectorAll(".reveal").forEach((n) => io.observe(n));
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <div className="cs27" ref={root}>
      <div className="progress" aria-hidden="true" />
      <nav className="topnav" aria-label="Main">
        <Link className="back" href="/#work">← all work</Link>
        <div className="links">
          <Link href="/#quests">side quests</Link>
          <Link href="/about">about me</Link>
          <a className="cta" href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "case_nav" })}>say hey ↗</a>
        </div>
      </nav>
      <main id="main-content" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
      <footer className="foot">
        <p className="big">let&apos;s build something <em>worth shipping.</em></p>
        <ul>
          <li><a href="mailto:tanuja375@gmail.com">tanuja375@gmail.com</a></li>
          <li><a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "case_footer" })}>Book a 30 minute call ↗</a></li>
          <li><a href="https://www.linkedin.com/in/tanujabodas23/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        </ul>
        <CoffeeRing id="cs27-cup" className="spill" />
      </footer>
    </div>
  );
}

export type Cut = { name: string; why: string; visual?: React.ReactNode };

export function DoNotOpen({ project, slug, cuts }: { project: string; slug: string; cuts: Cut[] }) {
  const [open, setOpen] = useState(false);
  const noteRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLButtonElement>(null);

  const openIt = () => {
    if (open) return;
    setOpen(true);
    track("do_not_open", { project: slug });
    setTimeout(() => noteRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
  };

  return (
    <section className="dno wrap" aria-label="Explorations that did not make the cut">
      <button ref={fileRef} className={`file${open ? " open" : ""}`} type="button" aria-expanded={open} aria-controls={`dno-${slug}`} onClick={openIt}>
        <span className="tab"><span>CASE FILE</span></span>
        <span className="back" />
        <span className="front">
          <span className="label">PROJECT: <b>{project}</b><br />CONTENTS: <b>explorations, rejected</b><br />STATUS: <b>not for public eyes</b></span>
          <span className="stamp">DO NOT OPEN</span>
          <span className="seriously">(seriously.)</span>
        </span>
      </button>
      <p className="hint">{open ? "You opened it. Of course you did." : "It's sealed for a reason."}</p>

      <div className={`contents${open ? " show" : ""}`} id={`dno-${slug}`}>
        <div className="note" ref={noteRef}>
          Now that you&apos;ve opened it, here&apos;s the messy part I wasn&apos;t showing off earlier.
          <small>the explorations that didn&apos;t make the cut, and why</small>
        </div>
        <div className="cuts">
          {cuts.map((c, i) => (
            <figure className="cut" key={`${i}-${c.name}`}>
              <div className="img">{c.visual ?? c.name}</div>
              <h4>{c.name}</h4>
              <p>{c.why}</p>
            </figure>
          ))}
        </div>
        <button className="seal" type="button" onClick={() => { setOpen(false); fileRef.current?.focus(); fileRef.current?.scrollIntoView({ block: "center" }); }}>
          Seal it back up
        </button>
      </div>
    </section>
  );
}

export function NextProject({ href, title }: { href: string; title: string }) {
  return (
    <Link className="next wrap" href={href}>
      <div className="k">Next case study</div>
      <div className="t">{title} →</div>
    </Link>
  );
}
