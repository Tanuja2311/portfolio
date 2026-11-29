"use client";

import { useEffect, useRef } from "react";

// A small sign-off for the finale. The car comes in from the left, stops in a pit box in the
// middle for a tyre change (hards off, mediums on, the stop timer counts to 2.4 s), then
// leaves to the right. Tap or click the strip to run it again. With reduced motion the car
// stays parked in the box, already on new tyres.
const DURATION = 4600;
const STOP_AT = 0.3, STOP_END = 0.66, SWAP_AT = 0.5;
const STOP_TIME = 2.4;
const HARD = "#F4F4F6", MEDIUM = "#FFD12E";

export function FinishCar() {
  const strip = useRef<HTMLButtonElement>(null);
  const car   = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLDivElement>(null);
  const box   = useRef<HTMLDivElement>(null);
  const timer = useRef<HTMLSpanElement>(null);
  const still = useRef(false);
  const raf   = useRef(0);

  const mid = () => ((strip.current?.offsetWidth ?? 0) - (car.current?.offsetWidth ?? 0)) / 2;

  function run() {
    const s = strip.current, c = car.current, l = lines.current, b = box.current, t = timer.current;
    if (!s || !c || !l || !b || !t || still.current) return;
    for (const el of [c, l, b, t, ...c.querySelectorAll(".fc-tyre")]) el.getAnimations().forEach((a) => a.cancel());
    cancelAnimationFrame(raf.current);

    const from = -c.offsetWidth - 40, to = s.offsetWidth + 200, m = mid();
    const opts = { duration: DURATION, fill: "both" as const };
    c.animate([
      { transform: `translate(${from}px, 0)`, offset: 0, easing: "cubic-bezier(0.15, 0.6, 0.3, 1)" },
      { transform: `translate(${m}px, 0)`, offset: STOP_AT },
      { transform: `translate(${m}px, -3px)`, offset: STOP_AT + 0.04 },   // on the jacks
      { transform: `translate(${m}px, -3px)`, offset: STOP_END - 0.05 },
      { transform: `translate(${m}px, 0)`, offset: STOP_END, easing: "cubic-bezier(0.55, 0, 0.85, 0.4)" },
      { transform: `translate(${to}px, 0)`, offset: 1 },
    ], opts);
    l.animate([
      { opacity: 1, offset: 0 }, { opacity: 1, offset: STOP_AT - 0.04 }, { opacity: 0, offset: STOP_AT },
      { opacity: 0, offset: STOP_END + 0.03 }, { opacity: 1, offset: STOP_END + 0.1 }, { opacity: 1, offset: 1 },
    ], opts);
    const fade = [
      { opacity: 0, offset: 0 }, { opacity: 0, offset: STOP_AT - 0.12 }, { opacity: 1, offset: STOP_AT - 0.04 },
      { opacity: 1, offset: STOP_END + 0.08 }, { opacity: 0, offset: STOP_END + 0.16 }, { opacity: 0, offset: 1 },
    ];
    b.animate(fade, opts);
    t.animate(fade, opts);
    c.querySelectorAll(".fc-tyre").forEach((ty) => ty.animate([
      { stroke: HARD, offset: 0 }, { stroke: HARD, offset: SWAP_AT }, { stroke: MEDIUM, offset: SWAP_AT + 0.01 }, { stroke: MEDIUM, offset: 1 },
    ], opts));

    // the stop timer
    const start = performance.now();
    const tick = (now: number) => {
      const p = (now - start) / DURATION;
      const k = Math.min(1, Math.max(0, (p - STOP_AT) / (STOP_END - STOP_AT)));
      t.textContent = `${(k * STOP_TIME).toFixed(1)} s`;
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const s = strip.current, c = car.current;
    if (!s || !c) return;
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still.current) {
      c.style.transform = `translate(${mid()}px, 0)`;
      c.querySelectorAll<SVGElement>(".fc-tyre").forEach((ty) => ty.setAttribute("stroke", MEDIUM));
      if (lines.current) lines.current.style.opacity = "0";
      if (box.current) box.current.style.opacity = "1";
      if (timer.current) { timer.current.style.opacity = "1"; timer.current.textContent = `${STOP_TIME.toFixed(1)} s`; }
      return;
    }
    c.style.transform = `translate(${-c.offsetWidth - 40}px, 0)`;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { run(); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(s);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); };
  }, []);

  return (
    <button
      ref={strip}
      type="button"
      onClick={run}
      aria-label="Send the car round again"
      style={{
        position: "relative", display: "block", width: "100%", height: 112, margin: "8px 0 0",
        padding: 0, border: 0, background: "none", cursor: "pointer", overflow: "hidden",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      {/* pit box, in the middle */}
      <div ref={box} aria-hidden style={{
        position: "absolute", left: "50%", bottom: 0, width: 236, height: 10, transform: "translateX(-50%)", opacity: 0,
        border: "2px solid rgba(244,244,246,0.55)", borderBottom: 0, borderRadius: "3px 3px 0 0",
      }} />
      <span ref={timer} aria-hidden style={{
        position: "absolute", left: "50%", top: 4, transform: "translateX(-50%)", opacity: 0,
        fontStyle: "italic", fontWeight: 700, fontSize: 15, letterSpacing: "0.02em", color: "#F4F4F6",
        fontVariantNumeric: "tabular-nums",
      }}>0.0 s</span>
      <div ref={car} aria-hidden style={{ position: "absolute", left: 0, bottom: 6, width: 200, display: "flex", alignItems: "flex-end" }}>
        {/* speed lines behind the car */}
        <div ref={lines}>
          <span style={{ position: "absolute", right: "100%", bottom: 22, width: 140, height: 2, borderRadius: 1, background: "linear-gradient(to right, transparent, rgba(237,28,36,0.7))" }} />
          <span style={{ position: "absolute", right: "100%", bottom: 34, width: 90, height: 2, borderRadius: 1, background: "linear-gradient(to right, transparent, rgba(244,244,246,0.35))" }} />
        </div>
        <svg viewBox="0 0 240 64" width="200" height="53" role="presentation">
          <rect x="4" y="8" width="30" height="6" rx="1.5" fill="#ED1C24"/>
          <rect x="6" y="8" width="5" height="30" rx="1" fill="#A3121A"/>
          <path d="M20 50 H222 L230 52 H22 Z" fill="#20222B"/>
          <path d="M10 44 L12 34 Q40 30 62 27 L104 24 Q118 23 126 22 L134 16 Q144 13 152 17 L158 24 Q190 28 214 36 L232 42 L236 47 L214 48 L40 48 L12 48 Z" fill="#ED1C24"/>
          <path d="M66 40 Q100 34 150 36 L170 42 L66 44 Z" fill="#A3121A"/>
          <circle cx="141" cy="20" r="5" fill="#F4F4F6"/>
          <path d="M126 21 Q138 8 156 18" stroke="#A3A7B2" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
          <rect x="176" y="33" width="20" height="3" rx="1.5" fill="#F4F4F6" transform="rotate(10 186 34)"/>
          <path d="M212 50 L240 50 L240 53 L210 53 Z" fill="#ED1C24"/>
          <rect x="234" y="42" width="4" height="11" rx="1" fill="#A3121A"/>
          <circle cx="52" cy="47" r="15" fill="#15161B"/><circle cx="52" cy="47" r="7" fill="#2C2F3A"/><circle cx="52" cy="47" r="11" className="fc-tyre" fill="none" stroke="#F4F4F6" strokeWidth="1.4"/>
          <circle cx="198" cy="49" r="13" fill="#15161B"/><circle cx="198" cy="49" r="6" fill="#2C2F3A"/><circle cx="198" cy="49" r="9.5" className="fc-tyre" fill="none" stroke="#F4F4F6" strokeWidth="1.4"/>
        </svg>
      </div>
    </button>
  );
}
