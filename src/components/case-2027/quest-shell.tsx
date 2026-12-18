"use client";

// The 2027 nav and footer for Side Quests, in a dark tone that matches the Monaco world.
// Only the nav and footer are styled here (scoped to .qs27 > ...), so the series and
// episode pages keep their own components and styles untouched.

import { useEffect, useRef } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { SiteFooter } from "@/components/site-footer";
import { MobileMenu } from "@/components/mobile-menu";
import "./quests-2027.css";

const CALENDLY = "https://calendly.com/tanuja375/30min";

export function QuestShell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = root.current?.querySelector<HTMLElement>(":scope > .qprogress");
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="qs27" ref={root}>
      <div className="qprogress" aria-hidden="true" />
      <nav className="qnav" aria-label="Main">
        <Link className="back" href="/">← home</Link>
        <div className="links">
          <Link href="/#work">work</Link>
          <Link href="/side-quests">side quests</Link>
          <Link href="/about">about me</Link>
          <a className="cta" href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "quests_nav" })}>say hey ↗</a>
        </div>
        <MobileMenu where="quests" tone="dark" />
      </nav>
      <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
      <SiteFooter where="quests" className="qfoot" spillClass="qspill" ringId="qs27-cup" />
    </div>
  );
}
