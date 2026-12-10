"use client";

// The 2027 nav and footer for Side Quests, in a dark tone that matches the Monaco world.
// Only the nav and footer are styled here (scoped to .qs27 > ...), so the series and
// episode pages keep their own components and styles untouched.

import { useEffect, useRef } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { CoffeeRing } from "@/components/coffee-ring";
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
      </nav>
      <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
      <footer className="qfoot">
        <p className="big">let&apos;s build something <em>worth shipping.</em></p>
        <ul>
          <li><a href="mailto:tanuja375@gmail.com">tanuja375@gmail.com</a></li>
          <li><a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "quests_footer" })}>Book a 30 minute call ↗</a></li>
          <li><a href="https://www.linkedin.com/in/tanujabodas23/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        </ul>
        <CoffeeRing id="qs27-cup" className="qspill" />
      </footer>
    </div>
  );
}
