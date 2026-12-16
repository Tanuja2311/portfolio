"use client";

// 2027 design: the homepage as one scroll story.
// loader -> hero -> "you came for the work. fair." -> "but first, a pencil." (sketch becomes product,
// then zooms inside) -> work track -> side quests -> off the clock -> footer.
// All scroll motion is driven by one requestAnimationFrame loop, reversible, and switched off
// for people who prefer reduced motion.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { track } from "@/lib/analytics";
import "./home-2027.css";
import { CoffeeRing } from "@/components/coffee-ring";
import { CaseCover, type Kind } from "@/components/case-2027/covers";

const CALENDLY = "https://calendly.com/tanuja375/30min";

const WORK: { title: string; tag: string; headline: string; href: string; img: string; slug: string; cover?: Kind }[] = [
  { title: "Rewards & Recognition", tag: "ZingHR · Enterprise HR", headline: "Turned 13 years of one admin's diary into a system anyone can run.", href: "/work/rewards-and-recognition", img: "/images/rewards-recognition/hero.png", slug: "rewards-recognition", cover: "rewards" },
  { title: "MyRCloud", tag: "Recruitment marketplace", headline: "Recruitment marketplace replacing Google Sheets for 600+ partners.", href: "/work/myrcloud", img: "/images/myrcloud/hero.png", slug: "myrcloud", cover: "myrcloud" },
  { title: "Employee Dossier", tag: "Enterprise HR · Redesign", headline: "Redesigned ZingHR's employee record into a single, scannable page.", href: "/work/employee-dossier", img: "/images/employee-dossier/hero.png", slug: "employee-dossier", cover: "dossier" },
  { title: "UrbanPark", tag: "Marketplace · MS thesis", headline: "A driveway rental platform designed around what homeowners actually fear.", href: "/work/urbanpark", img: "/images/urbanpark/hero.jpg", slug: "urbanpark", cover: "urbanpark" },
  { title: "The Wren Gala", tag: "Designed and built · Client", headline: "A charity gala website, designed and shipped in under two weeks.", href: "/built-with-ai/wren-gala", img: "/images/wren-gala/hero.png", slug: "wren-gala", cover: "wren" },
];

// Hook sketch: simple shapes, roughened by the shared SVG filter
const SKETCH = [
  "M8 8 H512 V366 H8 Z",
  "M28 28 H228 V50 H28 Z", "M28 64 H148",
  "M492 46 A20 20 0 1 1 491.9 45.9",
  "M28 92 H248 V176 H28 Z", "M44 112 H120 M44 146 H170",
  "M272 92 H492 V176 H272 Z", "M288 112 H364 M288 146 H414",
  "M28 196 H328 V346 H28 Z",
  "M50 330 V290 H70 V330 M88 330 V270 H108 V330 M126 330 V282 H146 V330 M164 330 V255 H184 V330 M202 330 V262 H222 V330 M240 330 V245 H260 V330 M278 330 V275 H298 V330",
  "M352 196 H492 V236 H352 Z", "M352 248 H492 V288 H352 Z",
  "M352 306 H492 V346 H352 Z M392 326 H452",
];
const BAR_HEIGHTS = [0.45, 0.62, 0.5, 0.78, 0.7, 0.92, 0.58];

// Off the clock: a mock petition. Signing is remembered on this device only; there's no count,
// because there's no database behind it and a number would be made up.
const PETITION_KEY = "tb_faucet_petition";

function Petition() {
  const [signed, setSigned] = useState(false);
  const [thanked, setThanked] = useState(false);
  useEffect(() => {
    try {
      // Read the saved signature after mount, so server and client render the same first frame.
      if (localStorage.getItem(PETITION_KEY) === "1") requestAnimationFrame(() => setSigned(true));
    } catch {}
  }, []);
  const sign = () => {
    if (signed) { setThanked(true); return; }
    setSigned(true);
    setThanked(true);
    try { localStorage.setItem(PETITION_KEY, "1"); } catch {}
    track("petition_sign", { petition: "faucets" });
  };
  return (
    <>
      <button type="button" className={`petition${signed ? " signed" : ""}`} onClick={sign} aria-pressed={signed}>
        {signed ? "signed ✓" : "sign the petition"}
      </button>
      <span className={`petition-thanks${thanked ? " show" : ""}`} role="status" aria-live="polite">
        {thanked ? "Thank you for signing the petition." : ""}
      </span>
    </>
  );
}

// "What keeps me up at night": me, wide awake at 3:07, thoughts cycling in a bubble.
// Drawn with the same rough pencil filter as the rest of the page.
function AwakeAt307() {
  const ink = { fill: "none", stroke: "#151515", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className="awake" viewBox="0 0 460 170" role="img" aria-label="A hand-drawn sketch of Tanuja lying in bed wide awake at 3:07 am, thoughts cycling in a bubble above her">
      <g className="rough">
        {/* window with the moon */}
        <rect x="22" y="22" width="86" height="64" rx="4" {...ink} />
        <path d="M65 22 V86 M22 54 H108" {...ink} strokeWidth={1.6} />
        <path d="M44 33 a10 10 0 1 0 9 15 a8 8 0 1 1 -9 -15 z" fill="#f2b705" stroke="#151515" strokeWidth={1.6} />
        <path d="M88 34 l2 4 m-4 -2 l4 0 M80 70 l1.5 3 m-3 -1.5 l3 0" {...ink} strokeWidth={1.4} />
        {/* zzz, crossed out */}
        <text x="132" y="62" className="hand" fontSize="24" fill="#8a857c">zzz</text>
        <path d="M128 56 L170 50" stroke="#c4302b" strokeWidth={2.4} strokeLinecap="round" />
        {/* bed */}
        <path d="M118 140 H404 M118 140 V160 M404 140 V160 M120 128 H402" {...ink} />
        <path d="M404 82 V160 M404 82 Q418 78 420 90 V160" {...ink} />
        {/* blanket over me, feet bump on the left */}
        <path d="M128 128 Q132 110 150 112 Q160 104 172 114 Q240 108 300 116 Q340 112 356 118 L360 128 Z" {...ink} fill="#fbf8f1" />
        <path d="M190 116 Q230 122 270 117" {...ink} strokeWidth={1.4} />
        {/* pillow, head, ponytail */}
        <path d="M352 126 Q350 108 372 110 Q398 106 402 116 Q404 128 380 128 Z" {...ink} fill="#fbf8f1" />
        <circle cx="374" cy="104" r="14" fill="#fbf8f1" stroke="#151515" strokeWidth={2.2} />
        {/* hair, and the ponytail spilling over the pillow */}
        <path d="M377 90.4 A14 14 0 0 1 386 112 Q382 101 377 90.4 Z" fill="#151515" stroke="#151515" strokeWidth={2} strokeLinejoin="round" />
        <path d="M387 100 Q404 98 403 113 Q402 124 393 128 Q398 115 386 108 Z" fill="#151515" stroke="#151515" strokeWidth={1.6} strokeLinejoin="round" />
        <circle cx="388" cy="102" r="3" fill="#2a48d4" stroke="#151515" strokeWidth={1.2} />
        {/* eyes wide open, blinking now and then */}
        <g className="blink">
          <circle cx="368" cy="99" r="2.2" fill="#151515" />
          <circle cx="377" cy="98" r="2.2" fill="#151515" />
        </g>
        <path d="M368 109 H376" {...ink} strokeWidth={1.8} />
        {/* bedside table and the clock */}
        <path d="M424 128 H454 M428 128 V160 M450 128 V160" {...ink} />
        <rect x="422" y="104" width="34" height="22" rx="4" {...ink} strokeWidth={1.8} />
        {/* thought bubble */}
        <circle className="tb tb1" cx="356" cy="80" r="3" {...ink} strokeWidth={1.6} />
        <circle className="tb tb2" cx="343" cy="66" r="5" {...ink} strokeWidth={1.6} />
        <path d="M232 52 Q226 30 250 28 Q258 12 282 18 Q300 6 318 18 Q342 14 340 36 Q352 52 330 58 Q320 70 296 64 Q276 74 258 64 Q232 70 232 52 Z" {...ink} fill="#fbf8f1" strokeWidth={1.8} />
      </g>
      <text x="439" y="120" textAnchor="middle" className="clock">3<tspan className="colon">:</tspan>07</text>
      <g className="thoughts" fontSize="26">
        <text className="th th1 hand" x="286" y="50" textAnchor="middle">?</text>
        <text className="th th2 hand" x="286" y="50" textAnchor="middle">AI?</text>
        <text className="th th3 hand" x="286" y="50" textAnchor="middle">c / k ?</text>
      </g>
    </svg>
  );
}

export function Home2027({ moreQuestions = 0 }: { moreQuestions?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends Element = HTMLElement>(sel: string) => el.querySelector(sel) as T;
    const qa = <T extends Element = HTMLElement>(sel: string) => Array.from(el.querySelectorAll(sel)) as T[];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
    const eo = (t: number) => 1 - Math.pow(1 - t, 3);
    const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const back = (t: number) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const turb = q<SVGElement>("#h27-turb");
    let raf = 0, lraf = 0;
    let alive = true;

    const prepStroke = (p: SVGPathElement) => {
      const L = p.getTotalLength();
      p.dataset.len = String(L);
      p.style.strokeDasharray = String(L);
      p.style.strokeDashoffset = String(L);
    };

    // ---------- Loader: about 1.6s, once per visit ----------
    const loader = q(".loader");
    const lStatus = q(".loader .status");
    const lSketch = q<SVGGElement>("#h27-lsketch");
    const lStrokes = Array.from(lSketch.children) as SVGPathElement[];
    const lPieces = Array.from(q<SVGGElement>("#h27-lbuilt").children) as SVGElement[];
    lStrokes.forEach(prepStroke);
    lPieces.forEach((r) => { r.style.transformBox = "fill-box"; r.style.transformOrigin = "center"; r.style.opacity = "0"; });
    const LT = { draw: [80, 820], build: [820, 1180], out: [1250, 1600], end: 1600 };
    let seen = false;
    try { seen = sessionStorage.getItem("h27-loader") === "1"; sessionStorage.setItem("h27-loader", "1"); } catch { /* storage blocked */ }

    const ready = () => el.classList.add("ready");
    const endLoader = () => { loader.classList.add("gone"); loader.setAttribute("aria-hidden", "true"); ready(); };

    if (seen || reduce) {
      endLoader();
    } else {
      const lStart = performance.now();
      const lframe = (now: number) => {
        if (!alive) return;
        const t = now - lStart;
        const span = LT.draw[1] - LT.draw[0];
        lStrokes.forEach((p, i) => {
          const a = LT.draw[0] + (i / lStrokes.length) * span * 0.7;
          p.style.strokeDashoffset = String(+(p.dataset.len || 0) * (1 - eo(seg(t, a, a + span * 0.45))));
        });
        lPieces.forEach((r, i) => {
          const a = LT.build[0] + i * 32, k = seg(t, a, a + 200);
          r.style.opacity = String(eo(k));
          r.style.transform = `scale(${k > 0 ? 0.7 + 0.3 * back(k) : 0.7})`;
        });
        lSketch.style.opacity = String(1 - eio(seg(t, LT.build[0] + 60, LT.build[1])));
        lStatus.textContent = t < LT.build[0] ? "designing" : "building";
        loader.style.transform = `translateY(${-100 * eio(seg(t, LT.out[0], LT.out[1]))}%)`;
        if (t > LT.build[1]) ready();
        if (t < LT.end) lraf = requestAnimationFrame(lframe); else endLoader();
      };
      lraf = requestAnimationFrame(lframe);
    }

    // ---------- Hook ----------
    const hStrokes = qa<SVGPathElement>("#h27-hsketch path");
    hStrokes.forEach(prepStroke);
    const hSketch = q<SVGGElement>("#h27-hsketch");
    const builtEls = qa("#h27-built > .el");
    const bars = qa(".bar");
    const sw1 = q("#h27-sw1"), knob = sw1.querySelector("b") as HTMLElement;
    const n1 = q("#h27-n1"), n2 = q("#h27-n2");

    // ---------- Sections ----------
    const welcome = q(".welcome"), hook = q(".hook"), workTrack = q(".work .track"), work = q(".work");
    const words = qa(".welcome .wd"), wLine = q<SVGPathElement>("#h27-wline");
    const say = q(".hook .say"), inside = q(".hook .inside"), fwrap = q(".fwrap"), fbg = q(".frame .bg"), dim = q(".dim");
    const strip = q(".strip"), cards = Array.from(strip.children) as HTMLElement[];
    const progBar = q(".prog b"), progPct = q(".prog span"), skip = q(".skip");
    const quests = q(".quests"), series = q(".series"), lights = qa(".light"), foot = q(".foot");

    const prog = (s: HTMLElement) => { const r = s.getBoundingClientRect(); return clamp(-r.top / (s.offsetHeight - innerHeight)); };
    // Progress from the moment a section enters at the bottom of the screen to the end of its pin.
    const progIn = (s: HTMLElement) => clamp((innerHeight - s.getBoundingClientRect().top) / s.offsetHeight);
    const sm = { w: 0, h: 0, k: 0 };
    let lastSeed = -1, lastKey = NaN, still = 0, lastY = scrollY;
    const visible = (r: DOMRect, m = 0) => r.bottom > -m && r.top < innerHeight + m;

    const frame = (now: number) => {
      if (!alive) return;
      // The hand-drawn "boil": only touch the filter when its seed actually changes (every 120ms),
      // and only while the sketchy lines are on screen. Writing it every frame redrew every rough line.
      const seed = 1 + (Math.floor(now / 120) % 5);
      if (seed !== lastSeed && (scrollY < work.offsetTop || visible(quests.getBoundingClientRect()))) { turb?.setAttribute("seed", String(seed)); lastSeed = seed; }
      const k = reduce ? 1 : 0.1;
      const tw = progIn(welcome), th = prog(hook), tk = prog(workTrack);
      // Nothing scrolled and the easing has settled: skip the rest of the frame.
      const key = scrollY * 31 + innerWidth * 7 + innerHeight;
      const settled = Math.abs(tw - sm.w) < 1e-4 && Math.abs(th - sm.h) < 1e-4 && Math.abs(tk - sm.k) < 1e-4;
      still = key === lastKey && settled ? still + 1 : 0;
      lastKey = key;
      if (!reduce && still > 2) { raf = requestAnimationFrame(frame); return; }
      // A jump (back button, reload mid-page, a jump link landing) snaps every scene to where it
      // belongs instead of easing from where it was, so the work strip doesn't slide across.
      const jumped = Math.abs(scrollY - lastY) > innerHeight * 1.5;
      lastY = scrollY;
      const ease = jumped ? 1 : k;
      sm.w += (tw - sm.w) * ease;
      sm.h += (th - sm.h) * ease;
      sm.k += (tk - sm.k) * ease;

      // "you came for the work." rises word by word while the section slides into view
      // (it pins at about 0.59), so the screen is never empty; "fair." lands once it's pinned.
      words.forEach((w, i) => {
        const last = i === words.length - 1;
        const a = last ? 0.68 : 0.2 + i * 0.06;
        const len = last ? 0.12 : 0.16;
        const raw = reduce ? 1 : seg(sm.w, a, a + len);
        const f = last ? back(raw) : eo(raw);
        w.style.opacity = String(Math.min(1, raw * 1.6));
        w.style.transform = last ? `scale(${0.7 + 0.3 * f}) rotate(${(1 - raw) * -4}deg)` : `translateY(${(1 - f) * 40}px)`;
      });
      wLine.style.strokeDashoffset = String(1 - eo(reduce ? 1 : seg(sm.w, 0.8, 0.92)));

      // Hook: sketch -> built -> working -> zoom inside
      const p = sm.h;
      // The heading arrives while the section slides into view, not after it pins.
      const enter = reduce ? 1 : Math.max(seg(clamp((innerHeight - hook.getBoundingClientRect().top) / innerHeight), 0.35, 0.9), seg(p, 0, 0.06));
      say.style.opacity = String(eo(enter) * (1 - seg(p, 0.66, 0.74)));
      say.style.transform = `translateY(${(1 - eo(enter)) * 20}px)`;
      hStrokes.forEach((s, i) => {
        const a = 0.06 + (i / hStrokes.length) * 0.26;
        s.style.strokeDashoffset = String(+(s.dataset.len || 0) * (1 - eo(seg(p, a, a + 0.08))));
      });
      fbg.style.opacity = String(eo(seg(p, 0.38, 0.44)));
      builtEls.forEach((b, i) => {
        const a = 0.4 + i * 0.012, kk = seg(p, a, a + 0.05);
        b.style.opacity = String(eo(kk));
        b.style.transform = `scale(${kk > 0 ? 0.8 + 0.2 * back(kk) : 0.8})`;
      });
      hSketch.style.opacity = String(1 - eio(seg(p, 0.44, 0.52)));
      const live = seg(p, 0.54, 0.66);
      bars.forEach((b, i) => { b.style.transform = `scaleY(${lerp(0.1, BAR_HEIGHTS[i], eo(seg(live, i * 0.07, 0.5 + i * 0.07)))})`; });
      n1.textContent = Math.round(2418 * eo(live)).toLocaleString("en-US");
      const secs = Math.round(400 * eo(live));
      n2.textContent = `${Math.floor(secs / 60)}m ${String(secs % 60).padStart(2, "0")}s`;
      const flip = eio(seg(p, 0.64, 0.68));
      knob.style.left = `${3 + flip * 16}px`;
      sw1.style.background = `color-mix(in srgb, var(--accent) ${flip * 100}%, var(--line))`;
      inside.style.opacity = String(eo(seg(p, 0.66, 0.72)) * (1 - seg(p, 0.8, 0.86)));
      const z = reduce ? 0 : eio(seg(p, 0.74, 0.98));
      const fit = Math.min(1, (innerWidth * 0.9) / 520, (innerHeight * 0.6) / 374);
      fwrap.style.transform = `scale(${fit * (1 + z * 7)})`;
      dim.style.opacity = String(reduce ? 0 : eio(seg(p, 0.84, 0.98)));
      const hr = hook.getBoundingClientRect();
      const inHook = hr.top <= 0 && hr.bottom > 0; // keep the dark cover on until the zoom has fully left the screen
      dim.style.visibility = inHook ? "visible" : "hidden";

      // Work: horizontal track, cards curve away from the centre (only while it's on screen)
      if (visible(work.getBoundingClientRect(), 200)) {
        const maxX = strip.scrollWidth - innerWidth;
        strip.style.transform = `translateX(${-maxX * eio(sm.k)}px)`;
        const cx = innerWidth / 2;
        cards.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = (r.left + r.width / 2 - cx) / innerWidth;
          c.style.transform = reduce ? "none" : `rotateY(${clamp(d, -1, 1) * -22}deg) scale(${1 - Math.min(0.08, Math.abs(d) * 0.08)})`;
        });
      }

      // Chrome
      const wr = work.getBoundingClientRect();
      const inWork = wr.top < innerHeight * 0.5 && wr.bottom > innerHeight * 0.5;
      el.classList.toggle("dark", inWork || (+dim.style.opacity > 0.6 && inHook));
      const total = document.documentElement.scrollHeight - innerHeight;
      const pc = clamp(scrollY / total);
      progBar.style.height = `${pc * 100}%`;
      progPct.textContent = `${Math.round(pc * 100)}%`;
      const pastWork = wr.top < innerHeight;
      skip.style.opacity = pastWork ? "0" : "1";
      skip.style.pointerEvents = pastWork ? "none" : "auto";

      // Side quests: five start lights, then lights out
      const qr = quests.getBoundingClientRect();
      quests.classList.toggle("in", (innerHeight - qr.top) / (innerHeight * 1.1) > 0.12);
      const sr = series.getBoundingClientRect();
      const s = clamp((innerHeight - sr.top) / (innerHeight * 0.9));
      const allOut = s > 0.78;
      lights.forEach((l, i) => l.classList.toggle("on", !allOut && s > 0.3 + i * 0.08));
      series.classList.toggle("out", allOut);

      // Footer: the cup ring fades in once
      if (foot.getBoundingClientRect().top < innerHeight * 0.85) foot.classList.add("in");

      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onScroll = () => frame(performance.now());
    if (reduce) { frame(performance.now()); addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); }
    else raf = requestAnimationFrame(frame);

    // Tab title: "tussi na jao" while the visitor is on another tab
    const originalTitle = document.title;
    const onVis = () => { document.title = document.hidden ? "tussi na jao \u{1F97A}" : originalTitle; };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      alive = false;
      cancelAnimationFrame(raf); cancelAnimationFrame(lraf);
      removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      document.title = originalTitle;
    };
  }, []);

  return (
    <div className="h27" ref={root}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="h27-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence id="h27-turb" type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed="1" />
            <feDisplacementMap in="SourceGraphic" scale="3" />
          </filter>
        </defs>
      </svg>

      {/* Loader */}
      <div className="loader" role="status" aria-label="Loading">
        <svg viewBox="0 0 240 160" aria-hidden="true">
          <g id="h27-lbuilt">
            <rect x="10" y="10" width="220" height="140" rx="12" fill="#fbf8f1" stroke="#151515" strokeWidth="1.5" />
            <rect x="24" y="24" width="192" height="12" rx="4" fill="#2a48d4" />
            <rect x="24" y="46" width="80" height="60" rx="7" fill="#bdcaf5" />
            <rect x="114" y="50" width="96" height="6" rx="3" fill="#151515" opacity=".8" />
            <rect x="114" y="62" width="76" height="6" rx="3" fill="#151515" opacity=".5" />
            <rect x="114" y="74" width="88" height="6" rx="3" fill="#151515" opacity=".5" />
            <rect x="114" y="90" width="54" height="16" rx="5" fill="#2a48d4" />
            <rect x="24" y="118" width="192" height="18" rx="5" fill="#151515" opacity=".07" />
          </g>
          <g id="h27-lsketch" className="rough">
            <path className="sk" d="M10 12 H230 V150 H10 Z" />
            <path className="sk" d="M24 24 H216 V36 H24 Z" />
            <path className="sk" d="M24 46 H104 V106 H24 Z M24 46 L104 106 M104 46 L24 106" />
            <path className="sk" d="M114 53 H210 M114 65 H190 M114 77 H202" />
            <path className="sk" d="M114 90 H168 V106 H114 Z" />
            <path className="sk" d="M24 118 H216 V136 H24 Z" />
          </g>
        </svg>
        <div className="status">designing</div>
      </div>

      <nav className="topnav" aria-label="Main">
        <a href="#work">work</a>
        <a href="#quests">side quests</a>
        <Link href="/about">about me</Link>
        <a href="/resume.pdf" onClick={() => track("resume_download", { location: "nav" })}>resume ↓</a>
        <a className="r" href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "nav" })}>say hey ↗</a>
      </nav>
      <div className="prog" aria-hidden="true"><i><b /></i><span>0%</span></div>
      <nav aria-label="Skip"><a className="skip" href="#work" onClick={() => track("skip_to_work")}>Skip to work →</a></nav>

      <main id="main-content" tabIndex={-1} style={{ outline: "none" }}>
        {/* Hero */}
        <header className="hero">
          <div>
            <div className="eyebrow rise d1">Senior product designer &amp; builder</div>
            <div className="hey rise d2">hey, I&apos;m
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path className="rough" d="M2 8 Q 20 2, 38 8 T 74 8 T 110 8 T 146 8 T 198 7" fill="none" stroke="#2a48d4" strokeWidth="2.5" strokeLinecap="round" /></svg>
            </div>
            <h1 className="name rise d3">tanuja<i>.</i></h1>
          </div>

          <div className="polas rise d4">
            <figure className="pola p1">
              <div className="ph"><Image src="/images/about/back-home.jpg" alt="Tanuja smiling at Mumbai airport arrivals with a trolley piled high with suitcases and boxes" fill sizes="190px" /></div>
              <figcaption>back home</figcaption>
            </figure>
            <figure className="pola p2">
              <div className="ph"><Image src="/images/about/portrait.jpeg" alt="Tanuja in her graduation cap and gown" fill sizes="190px" priority /></div>
              <figcaption>TJU, Philadelphia. class of &apos;25</figcaption>
            </figure>
            <figure className="pola p3">
              <div className="ph">[photo: desk or sketchbook]</div>
              <figcaption>where every screen starts</figcaption>
            </figure>
            <div className="thats hand" aria-hidden="true">that&apos;s me ↑</div>
          </div>

          <div className="lines rise d5">
            <p className="big">I design products.<br />I also build them, <em>in code.</em></p>
            <div className="facts">
              <span className="fact"><b>2</b> master&apos;s: MCA + MS UX</span>
              <span className="fact">Philadelphia <b>→</b> India</span>
              <span className="fact"><b>332</b> GitHub contributions this year</span>
            </div>
          </div>

          <div className="xp rise d5">
            <span className="k">Experience</span>
            <span className="co">TRIIBE <span className="tag">Currently here</span></span>
            <span className="sep" aria-hidden="true">/</span>
            <span className="co">ZingHR</span>
          </div>
        </header>

        {/* you came for the work. fair. */}
        <section className="welcome" aria-label="Introduction to the work">
          <div className="pin">
            <p className="w1"><span className="wd">you</span><span className="wd">came</span><span className="wd">for</span><span className="wd">the</span><span className="wd">work.</span></p>
            <p className="w2"><span className="wd">fair.</span>
              <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path className="rough" id="h27-wline" d="M2 9 Q 50 3, 100 9 T 198 8" fill="none" stroke="#2a48d4" strokeWidth="2.5" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 }} /></svg>
            </p>
            <div className="ks hand" aria-hidden="true">keep scrolling ↓</div>
          </div>
        </section>

        {/* but first, a pencil */}
        <section className="hook" aria-label="How I work: from sketch to shipped">
          <div className="pin">
            <p className="say">but first, <em>a pencil.</em></p>
            <div className="fwrap">
              <div className="frame" role="img" aria-label="A dashboard drawn as a pencil sketch, which then becomes a finished, working interface">
                <div className="bg" />
                <div id="h27-built">
                  <div className="el ttl">Weekly overview</div>
                  <div className="el sub">Updated just now</div>
                  <div className="el avatar" />
                  <div className="el tile" style={{ left: 28 }}><div className="k">Active users</div><div className="v" id="h27-n1">0</div><span className="d">+12%</span></div>
                  <div className="el tile" style={{ left: 272 }}><div className="k">Avg. session</div><div className="v" id="h27-n2">0m 00s</div><span className="d">+4%</span></div>
                  <div className="el chart"><div className="k">This week</div><div className="bars">{BAR_HEIGHTS.map((_, i) => <div className="bar" key={i} />)}</div></div>
                  <div className="el row" style={{ top: 196 }}><span>Notifications</span><span className="sw" id="h27-sw1"><b /></span></div>
                  <div className="el row" style={{ top: 248 }}><span>Weekly digest</span><span className="sw on"><b /></span></div>
                  <div className="el btn">Save changes</div>
                </div>
                <svg viewBox="0 0 520 374" aria-hidden="true">
                  <g id="h27-hsketch" className="rough">{SKETCH.map((d, i) => <path key={i} className="sk" d={d} />)}</g>
                </svg>
              </div>
            </div>
            <div className="inside hand" aria-hidden="true">let&apos;s go inside.</div>
          </div>
          <div className="dim" />
        </section>

        {/* Work */}
        <section className="work" id="work" aria-labelledby="h27-work-label">
          <div className="track">
            <div className="pin">
              <h2 className="label" id="h27-work-label">01 / Selected work</h2>
              <div className="strip">
                {WORK.map((w) => (
                  <Link className="card" href={w.href} key={w.slug} onClick={() => track("case_study_open", { project: w.slug })}>
                    <div className="top"><b>{w.title}</b><span>{w.tag}</span></div>
                    <div className="body">
                      <div className="head"><h3>{w.headline}</h3><span className="more">Read case study →</span></div>
                      <div className={`img${w.cover ? " has-cv" : ""}`}>{w.cover ? <CaseCover kind={w.cover} card /> : <Image src={w.img} alt="" fill sizes="(max-width: 900px) 78vw, 300px" />}</div>
                    </div>
                  </Link>
                ))}
                <Link className="card end" href="/work">See all work →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Side quests */}
        <section className="quests" id="quests" aria-labelledby="h27-q-title">
          {/* Two columns from the top: heading, intro and the Monaco card on the left;
              the sketch card and Next up on the right, level with the heading. */}
          <div className="q-grid">
            <div className="q-main">
              <div className="q-head">
                <div className="lab">02 / Side quests</div>
                <h2 id="h27-q-title">what I build<br /><em>on weekends.</em></h2>
                <div className="aside hand">a.k.a. my unhinged mental commentary ↓</div>
              </div>
            <Link className="series qc" href="/side-quests/monaco-2022" onClick={() => track("side_quest_open", { series: "monaco-2022" })}>
              <div className="meta"><span>Series 01 · 9 episodes</span><span>Complete</span></div>
              <h3>Monaco GP 2022</h3>
              <p className="desc">A race story told through interface motion, from the Ferrari pit wall, with real race data and an AI strategist called Rosso.</p>
              <div className="qa"><b>Could Ferrari have finished 1-2?</b><br />Rosso: <span>&ldquo;Not after lap 22.&rdquo;</span></div>
              <div className="lights" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i className="light" key={i} />)}</div>
              <div className="ep-row"><span>Ep 0 to Ep 8</span><span className="go">Lights out. Watch the finale →</span></div>
            </Link>
            </div>
            <div className="side qc">
              <p className="q-intro">No brief, no stakeholders, no good reason. Released like a diary, failures included.</p>
              <div className="mini night">
                <AwakeAt307 />
                <div className="lab">What keeps me up at night</div>
                <p className="qq">Are we losing empathy as we design with AI?</p>
                <p className="qq">Why is candy &ldquo;kandy&rdquo; but Cindy &ldquo;sindy&rdquo;?</p>
                <Link className="more-q hand" href="/side-quests/keeps-me-up-at-night">
                  {moreQuestions > 0 ? `${moreQuestions} more, if you can't sleep either →` : "if you can't sleep either →"}
                </Link>
              </div>
              <div className="mini">
                <div className="lab">Next up</div>
                <ul>
                  <li>A design system built only with Claude Code</li>
                  <li>AI video experiments with Google Flow</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Off the clock */}
        <section className="otc" aria-label="Off the clock">
          <div className="in">
            <div className="lab">Off the clock</div>
            <ul>
              <li>Ferrari loyalist, <em>yes, still</em></li>
              <li>reads maps for fun, <em>unironically</em></li>
              <li className="pet">petitioning to standardize faucets worldwide, <em>getting burnt by hot water is bad UX</em> <Petition /></li>
            </ul>
            <div className="someday">
              <svg viewBox="0 0 26 26" aria-hidden="true"><path className="rough" d="M4 5 L22 4 L21 22 L5 21 Z" fill="none" stroke="#2a48d4" strokeWidth="2" strokeLinejoin="round" /></svg>
              someday: watch a race at Monaco, and one at Monza.
            </div>
            <figure className="moka">
              <span className="tape" aria-hidden="true" />
              <div className="ph">[photo: your moka pot]</div>
              <figcaption>latest toy. bought with adult money.</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p className="big">let&apos;s build something <em>worth shipping.</em></p>
        <ul>
          <li><a href="mailto:tanuja375@gmail.com" onClick={() => track("book_call", { location: "footer_email" })}>tanuja375@gmail.com</a></li>
          <li><a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: "footer" })}>Book a 30 minute call ↗</a></li>
          <li><a href="https://www.linkedin.com/in/tanujabodas23/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a href="https://github.com/Tanuja2311" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        </ul>
        <small>Designed and built by Tanuja Bodas.</small>
        <CoffeeRing id="h27-cup" className="spill" />
      </footer>
    </div>
  );
}
