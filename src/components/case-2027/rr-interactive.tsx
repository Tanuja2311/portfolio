"use client";

// Rewards & Recognition: the three interactive moments.
// 1. DiaryHook: scroll turns the admin's diary and phone reminders into the Award Calendar.
// 2. JuryModel: employees in scope -> nominators -> the CHRO as the final jury.
// 3. Groups: the same people regrouped by location, function or team.
// All visuals are recreated and illustrative (the real screens are under NDA).

import { useEffect, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eo = (t: number) => 1 - Math.pow(1 - t, 3);

/* ---------------- 1. Diary to dashboard ---------------- */

const AWARDS = [
  { hw: "spot award · West · close noms 12th", name: "Spot award", region: "West", start: 0.05, len: 0.35 },
  { hw: "values award · North · ask HODs?!", name: "Values award", region: "North", start: 0.25, len: 0.4 },
  { hw: "team award · all regions · CHRO sign off", name: "Team award", region: "All regions", start: 0.45, len: 0.35 },
  { hw: "tenure 5 yrs → check joining dates!!", name: "Tenure", region: "Automatic", start: 0, len: 1, auto: true },
  { hw: "CEO on-spot · anytime", name: "CEO on-spot", region: "Anytime", start: 0.6, len: 0.12 },
  { hw: "behavioural · South · quarter end", name: "Behavioural", region: "South", start: 0.62, len: 0.3 },
];
const ROW_Y = (i: number) => 142 + i * 56;
const WEEKS_X = 630, WEEKS_W = 290;

export function DiaryHook() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrap = t.querySelector<HTMLElement>(".stagewrap")!;
    const stage = t.querySelector<HTMLElement>(".stage")!;
    const items = Array.from(t.querySelectorAll<HTMLElement>(".item"));
    const bars = Array.from(t.querySelectorAll<HTMLElement>(".bar"));
    const diary = t.querySelector<HTMLElement>(".diary")!;
    const phone = t.querySelector<HTMLElement>(".phone")!;
    const cal = t.querySelector<HTMLElement>(".cal")!;
    const caps = Array.from(t.querySelectorAll<HTMLElement>(".cap p"));
    let cp = 0, raf = 0;
    // On narrow screens the stage is too small to read at full width, so the "camera"
    // shows half the stage at a time and pans from the diary to the calendar.
    let scale = 1, narrow = false;

    const fit = () => {
      narrow = innerWidth < 760;
      const viewW = narrow ? 480 : 960;
      scale = Math.min(1, (innerWidth * 0.94) / viewW, (innerHeight * 0.7) / 540);
      wrap.style.width = `${viewW * scale}px`; wrap.style.height = `${540 * scale}px`;
      wrap.style.overflow = narrow ? "hidden" : "visible";
      stage.style.transformOrigin = "top left";
    };

    const render = (p: number) => {
      const pan = narrow ? eio(seg(p, 0.3, 0.6)) * 460 : 0;
      stage.style.transform = `scale(${scale}) translateX(${-pan}px)`;
      cal.style.opacity = String(eo(seg(p, 0.1, 0.25)));
      const gone = eio(seg(p, 0.55, 0.72));
      diary.style.opacity = String(1 - gone); diary.style.translate = `${-40 * gone}px 0`;
      phone.style.opacity = String(1 - gone); phone.style.translate = `${-40 * gone}px 0`;
      items.forEach((el, i) => {
        const a = 0.14 + i * 0.06;
        const k = eio(seg(p, a, a + 0.18));
        const sx = 76, sy = 116 + i * 34;
        const ex = 490, ey = ROW_Y(i) - 2;
        const x = sx + (ex - sx) * k, y = sy + (ey - sy) * k - Math.sin(k * Math.PI) * 40;
        el.style.transform = `translate(${x}px, ${y}px) rotate(${-2.5 * (1 - k)}deg)`;
        (el.children[0] as HTMLElement).style.opacity = String(1 - seg(k, 0.35, 0.7));
        (el.children[1] as HTMLElement).style.opacity = String(seg(k, 0.45, 0.85));
      });
      bars.forEach((b, i) => { b.style.transform = `scaleX(${eo(seg(p, 0.5 + i * 0.04, 0.62 + i * 0.04))})`; });
      const stageIdx = p < 0.15 ? 0 : p < 0.62 ? 1 : 2;
      caps.forEach((c, i) => c.classList.toggle("off", i !== stageIdx));
    };

    const frame = () => {
      const r = t.getBoundingClientRect();
      const p = clamp(-r.top / (t.offsetHeight - innerHeight));
      cp += (p - cp) * 0.1;
      render(cp);
      raf = requestAnimationFrame(frame);
    };

    fit();
    addEventListener("resize", fit);
    if (reduce) render(1); else raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); };
  }, []);

  return (
    <section className="hook" ref={track} aria-label="From diary to dashboard">
      <div className="pin">
        <div className="cap" aria-live="polite">
          <p>500 employees. 5 regions. 5 award types.<br />13 years. <em>One diary.</em></p>
          <p className="off">So I gave every award a <em>home.</em></p>
          <p className="off">From diary to <em>dashboard.</em></p>
        </div>
        <div className="stagewrap">
          <div className="stage" role="img" aria-label="Handwritten diary notes and phone reminders about awards move into a structured award calendar with nomination windows per award and region">
            <div className="diary"><span className="dh">awards :/</span></div>
            <div className="phone">
              <div className="scr">
                <div className="time">9:41</div>
                <div className="noti"><b>Reminder</b>Spot award noms close today</div>
                <div className="noti"><b>Reminder</b>Ask North HODs for values award</div>
                <div className="noti"><b>Reminder</b>Tenure list??</div>
              </div>
            </div>
            <div className="cal">
              <div className="top"><b>Award calendar</b><span>All regions ▾</span></div>
              <div className="weeks"><span>Wk 1</span><span>Wk 2</span><span>Wk 3</span><span>Wk 4</span></div>
            </div>
            {AWARDS.map((a, i) => (
              <div key={a.name} className={`bar${a.auto ? " auto" : ""}`} style={{ left: WEEKS_X + a.start * WEEKS_W, top: ROW_Y(i) + 2, width: a.len * WEEKS_W }} />
            ))}
            {AWARDS.map((a) => (
              <div className="item" key={a.hw}>
                <span className="hw">{a.hw}</span>
                <span className="ch">{a.name}<small>{a.region}</small></span>
              </div>
            ))}
          </div>
        </div>
        <p className="illus">Recreated for illustration. The real screens are under NDA.</p>
      </div>
    </section>
  );
}

/* ---------------- 2. The jury model ---------------- */

const NOMINATED = [1, 4, 7, 10];
const WINNER = 7;

export function JuryModel() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(560);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setW(el.clientWidth);
    measure();
    addEventListener("resize", measure);
    let timers: number[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) { setStep(2); return; }
      timers = [window.setTimeout(() => setStep(1), 500), window.setTimeout(() => setStep(2), 1700)];
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); removeEventListener("resize", measure); };
  }, [run]);

  const pad = 44;
  const pos = (i: number): [number, number] => {
    if (step >= 2 && i === WINNER) return [w / 2, 96];
    if (step >= 1 && NOMINATED.includes(i)) {
      const j = NOMINATED.indexOf(i);
      return [pad + ((w - 2 * pad) / 3) * j, 232];
    }
    return [pad + ((w - 2 * pad) / 11) * i, 360];
  };
  const cls = (i: number) => {
    if (step >= 2 && i === WINNER) return "dot win";
    if (step >= 1 && NOMINATED.includes(i)) return step >= 2 ? "dot nom out" : "dot nom";
    return step >= 1 ? "dot out" : "dot";
  };

  return (
    <div>
      <div className={`jury${step >= 2 ? " done" : ""}`} ref={box} role="img" aria-label="Twelve employees in scope. Nominators (managers, product owners and heads of product) shortlist four. The CHRO, as final jury, picks one.">
        <div className="lvl" style={{ top: 50 }}>CHRO · final jury</div>
        <div className="lvl" style={{ top: 186 }}>Nominators · manager, product owner, head of product</div>
        <div className="lvl" style={{ top: 314 }}>Employees in the award&apos;s groups</div>
        <div className="crown">the final call</div>
        {Array.from({ length: 12 }, (_, i) => {
          const [x, y] = pos(i);
          return <span key={i} className={cls(i)} style={{ transform: `translate(${x}px, ${y}px)` }} />;
        })}
      </div>
      <button className="replay" type="button" onClick={() => { setStep(0); setRun((r) => r + 1); }}>Replay</button>
    </div>
  );
}

/* ---------------- 3. Group-based configuration ---------------- */

const GROUPINGS = {
  location: { label: "By location", names: ["Mumbai", "Pune", "Bengaluru", "Delhi"], of: (i: number) => i % 4, pick: 0, note: "Spot award → the Mumbai office only" },
  function: { label: "By function", names: ["Design", "Engineering", "Sales", "HR"], of: (i: number) => Math.floor(i / 4), pick: 0, note: "Values award → every designer, in any city" },
  team: { label: "By team", names: ["Payroll squad", "Mobile squad", "Onboarding squad", "Growth squad"], of: (i: number) => (i + Math.floor(i / 4)) % 4, pick: 2, note: "Team award → one squad, across reporting lines" },
} as const;
type GroupKey = keyof typeof GROUPINGS;
const FUNC_COLORS = ["#2a48d4", "#2f9488", "#c98a1e", "#8b5cf6"];

export function Groups() {
  const field = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(520);
  const [by, setBy] = useState<GroupKey>("location");

  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const measure = () => setW(el.clientWidth);
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const g = GROUPINGS[by];
  const bw = w / 2 - 8, bh = 142;
  const boxXY = (b: number): [number, number] => [(b % 2) * (bw + 16), Math.floor(b / 2) * (bh + 16)];
  const slot = Math.min(40, (bw - 32) / 4);

  return (
    <div className="groups">
      <div className="gtabs" role="group" aria-label="Group people by">
        {(Object.keys(GROUPINGS) as GroupKey[]).map((k) => (
          <button key={k} type="button" aria-pressed={by === k} onClick={() => setBy(k)}>{GROUPINGS[k].label}</button>
        ))}
      </div>
      <div className="gfield" ref={field} aria-live="polite">
        {g.names.map((n, b) => {
          const [x, y] = boxXY(b);
          return <div key={n} className={`gbox${b === g.pick ? " pick" : ""}`} style={{ left: x, top: y, width: bw, height: bh }}><span>{n}</span></div>;
        })}
        {Array.from({ length: 16 }, (_, i) => {
          const b = g.of(i);
          const members = Array.from({ length: 16 }, (_, k) => k).filter((k) => g.of(k) === b);
          const j = members.indexOf(i);
          const [x, y] = boxXY(b);
          return (
            <span key={i} className="person" aria-hidden="true"
              style={{ background: FUNC_COLORS[Math.floor(i / 4)], transform: `translate(${x + 16 + j * slot}px, ${y + 62}px)` }} />
          );
        })}
      </div>
      <p className="gnote">{g.note}</p>
    </div>
  );
}
