"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { track } from "@/lib/analytics";
import { CALENDLY } from "@/components/site-footer";
import "./mobile-menu.css";

type Item = { label: string; href: string; download?: boolean; onClick?: () => void };

/**
 * Phone-only menu: a "menu" button that opens a full-screen list of links.
 * Sits inside each shell's top nav; the desktop links are hidden on phones by the shell's CSS.
 */
export function MobileMenu({ tone = "light", where }: { tone?: "light" | "dark"; where: "home" | "case" | "quests" }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const items: Item[] = [
    { label: "work", href: where === "home" ? "#work" : "/#work" },
    { label: "side quests", href: "/side-quests" },
    { label: "about me", href: "/about" },
    { label: "resume ↓", href: "/resume.pdf", download: true, onClick: () => track("resume_download", { location: `${where}_menu` }) },
  ];

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);
  // Rendered into <body>: the nav bars use backdrop-filter, which would trap a fixed overlay inside them
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <button ref={btn} type="button" className="mm-btn" aria-expanded={open} aria-controls="mm-panel" onClick={() => { setOpen(true); track("menu_open", { where }); }}>
        menu <span className="mm-bars" aria-hidden="true"><i /><i /></span>
      </button>
      {mounted && createPortal(<div ref={panel} id="mm-panel" className={`mm ${tone}${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="mm-top">
          <Link href="/" className="mm-name" onClick={close}>tanuja bodas</Link>
          <button type="button" className="mm-close" onClick={() => { close(); btn.current?.focus(); }}>close <span aria-hidden="true">✕</span></button>
        </div>
        <ul>
          {items.map((it, i) => (
            <li key={it.label} style={{ "--i": i } as React.CSSProperties}>
              {it.download || it.href.startsWith("#")
                ? <a href={it.href} onClick={() => { it.onClick?.(); close(); }}>{it.label}</a>
                : <Link href={it.href} onClick={close}>{it.label}</Link>}
            </li>
          ))}
          <li style={{ "--i": items.length } as React.CSSProperties}>
            <a className="mm-hey" href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => { track("book_call", { location: `${where}_menu` }); close(); }}>say hey ↗</a>
          </li>
        </ul>
        <p className="mm-note">Senior product designer &amp; builder.</p>
      </div>, document.body)}
    </>
  );
}
