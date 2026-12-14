"use client";

// Smooth scrolling only for jump links within the same page (#work, #prototype...).
// Page changes and the back button keep instant scrolling, so you land exactly where you were.
import { useEffect } from "react";

export function SmoothAnchors() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const root = document.documentElement;
      root.style.scrollBehavior = "smooth";
      clearTimeout(t);
      t = window.setTimeout(() => { root.style.scrollBehavior = ""; }, 1500);
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); clearTimeout(t); };
  }, []);
  return null;
}
