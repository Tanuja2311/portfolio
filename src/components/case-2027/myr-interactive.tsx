"use client";

// MyRCloud: interactive moments.
// 1. Journey: one requisition through six people, scroll-driven, with a live candidate funnel.
// 2. MissingFlows: one question that unfolded four unscoped flows (and six extra months).
// 3. Priority: "priority" is relative; try three definitions, see the one that shipped.
// 4. BrandColours: the brief (red, yellow, green everywhere) versus what shipped.
// 5. Stats: launch numbers that count up.
// Candidate numbers, positions and colours here are illustrative.

import { useEffect, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eo = (t: number) => 1 - Math.pow(1 - t, 3);

/* ---------------- 1. Journey ---------------- */

const NG = 70; // node gap on phones
const NODES = [
  { who: "Client", what: "has an opening" },
  { who: "CSM", what: "creates the requisition" },
  { who: "Partners", what: "accept and source · onboarded by PSMs" },
  { who: "QC team", what: "screens candidates" },
  { who: "Client", what: "interviews" },
  { who: "Offer", what: "made and accepted" },
  { who: "Joined", what: "day one" },
];
// Where each of the 40 sourced candidates drops out (node index), 7 = joins.
const DROPS: number[] = [
  ...Array(18).fill(3), ...Array(16).fill(4), ...Array(4).fill(5), 6, 7,
].map((d, i, a) => a[(i * 17) % a.length]); // spread them out so the stream looks natural

export function Journey() {
  const track = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = t.querySelector<HTMLElement>(".jstage")!;
    const wrap = t.querySelector<HTMLElement>(".jwrap")!;
    const nodes = Array.from(t.querySelectorAll<HTMLElement>(".jnode"));
    const fill = t.querySelector<HTMLElement>(".jline i")!;
    const dots = Array.from(t.querySelectorAll<HTMLElement>(".cand"));
    const counts = Array.from(t.querySelectorAll<HTMLElement>(".funnel b"));
    const rejQ = t.querySelector<HTMLElement>("#jr-qc")!, rejC = t.querySelector<HTMLElement>("#jr-cl")!;
    const caps = Array.from(t.querySelectorAll<HTMLElement>(".cap p"));
    let cp = 0, raf = 0, isNarrow = false, scale = 1;

    // jitter per dot, stable
    const jit = dots.map((_, i) => ({ a: ((i * 37) % 49) - 24, drop: 34 + ((i * 13) % 5) * 9, lag: (i % 20) * 0.045 + Math.floor(i / 20) * 0.02 }));

    const layout = () => {
      isNarrow = innerWidth < 760;
      setNarrow(isNarrow);
      const W = isNarrow ? 340 : 960, H = isNarrow ? 470 : 320;
      scale = isNarrow ? 1 : Math.min(1, (innerWidth * 0.94) / W);
      wrap.style.width = `${W * scale}px`; wrap.style.height = `${H * scale}px`;
      stage.style.width = `${W}px`; stage.style.height = `${H}px`;
      stage.style.transform = `scale(${scale})`; stage.style.transformOrigin = "top left";
    };
    const nodeXY = (i: number): [number, number] => (isNarrow ? [30, 30 + i * NG] : [80 + i * 133.3, 40]);
    const lane = (i: number, off: number): [number, number] => {
      const [x, y] = nodeXY(i);
      return isNarrow ? [250 + off * 0.7, y] : [x, 196 + off * 0.8];
    };

    const render = (p: number) => {
      nodes.forEach((n, i) => n.classList.toggle("on", p > 0.04 + i * 0.1));
      const lineP = clamp((p - 0.04) / 0.6);
      fill.style.transform = isNarrow ? `scaleY(${lineP})` : `scaleX(${lineP})`;

      const d = seg(p, 0.24, 0.84) * 5.2;
      const c = [0, 0, 0, 0, 0];
      let rq = 0, rc = 0;
      dots.forEach((el, i) => {
        const s = DROPS[i];
        const u = clamp(d - jit[i].lag, 0, 4);
        const visible = d - jit[i].lag > 0;
        const stopAt = s - 2;
        let x: number, y: number, op = visible ? 1 : 0;
        if (s <= 6 && u >= stopAt) {
          const k = eo(clamp((u - stopAt) * 2.5));
          const [bx, by] = lane(s, jit[i].a);
          x = isNarrow ? bx + (jit[i].drop - 10) * k : bx + jit[i].a * 0.6 * k; y = isNarrow ? by : by + jit[i].drop * k;
          op = visible ? 1 - 0.7 * k : 0;
          el.classList.toggle("qc", s === 3 && k > 0.2);
          el.classList.toggle("cl", s > 3 && k > 0.2);
          if (k > 0.5) { if (s === 3) rq++; else rc++; }
        } else {
          const seg0 = Math.min(3, Math.floor(u)), f = u - seg0;
          const [x1, y1] = lane(2 + seg0, jit[i].a), [x2, y2] = lane(Math.min(6, 3 + seg0), jit[i].a);
          x = x1 + (x2 - x1) * f; y = y1 + (y2 - y1) * f;
          el.classList.remove("qc", "cl");
        }
        el.style.transform = `translate(${x}px, ${y}px)`;
        el.style.opacity = String(op);
        if (visible) c[0]++;
        if (u >= 1 && s > 3) c[1]++;
        if (u >= 2 && s > 4) c[2]++;
        if (u >= 3 && s > 5) c[3]++;
        if (u >= 4 && s > 6) c[4]++;
      });
      counts.forEach((b, i) => { b.textContent = String(c[i]); });
      rejQ.textContent = String(rq); rejC.textContent = String(rc);
      const idx = p < 0.24 ? 0 : p < 0.8 ? 1 : 2;
      caps.forEach((cEl, i) => cEl.classList.toggle("off", i !== idx));
    };

    const frame = () => {
      const r = t.getBoundingClientRect();
      const p = clamp(-r.top / (t.offsetHeight - innerHeight));
      cp += (p - cp) * 0.1;
      render(cp);
      raf = requestAnimationFrame(frame);
    };

    layout();
    const onResize = () => { layout(); if (reduce) render(1); };
    addEventListener("resize", onResize);
    if (reduce) render(1); else raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", onResize); };
  }, []);

  return (
    <section className="journey" ref={track} aria-label="One requisition through six people">
      <div className="pin">
        <div className="cap" aria-live="polite">
          <p>Every requisition passed through <em>six people.</em></p>
          <p className="off">In a spreadsheet, nobody saw <em>the whole thing.</em></p>
          <p className="off">In MyRCloud, <em>everyone does.</em></p>
        </div>
        <div className="jwrap">
          <div className={`jstage${narrow ? " v" : ""}`} role="img" aria-label="A requisition moves from client to CSM to partners, QC, client interviews, offer and joining, while candidates drop out at each stage.">
            <div className="jline" style={narrow ? { left: 29, top: 30, width: 2, height: NG * 6 } : { left: 80, top: 59, width: 133.3 * 6, height: 2 }}><i /></div>
            {NODES.map((n, i) => (
              <div key={i} className="jnode" style={narrow ? { left: 30, top: 30 + i * NG } : { left: 80 + i * 133.3, top: 40 }}>
                <span className="ring">{String(i + 1).padStart(2, "0")}</span>
                <span><b>{n.who}</b><small>{n.what}</small></span>
              </div>
            ))}
            {DROPS.map((_, i) => <span key={i} className="cand" aria-hidden="true" />)}
          </div>
        </div>
        <div className="funnel" style={{ gridTemplateColumns: "repeat(5, minmax(0,1fr))" }} aria-live="off">
          <div><small>Sourced</small><b>0</b></div>
          <div><small>Screened</small><b>0</b></div>
          <div><small>Interviewed</small><b>0</b></div>
          <div><small>Offered</small><b>0</b></div>
          <div><small>Joined</small><b>0</b></div>
        </div>
        <div className="rej"><span><i style={{ background: "#c98a1e" }} />Rejected by QC <b id="jr-qc">0</b></span><span><i style={{ background: "var(--stamp)" }} />by client <b id="jr-cl">0</b></span></div>
        <p className="illus">Illustrative numbers.</p>
      </div>
    </section>
  );
}

/* ---------------- 2. Missing flows ---------------- */

export function MissingFlows() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="mflows" ref={ref}>
      <p className="q">&ldquo;So how does a partner actually get into the system?&rdquo;</p>
      <div className="grid">
        <div className="f"><b>Recruiter self sign-up</b><small>Partners join on their own, no informal introductions</small></div>
        <div className="f"><b>PSM verification</b><small>Pending, verified and rejected states</small></div>
        <div className="f"><b>Admin employee management</b><small>Who works inside MyRCloud, and with which access</small></div>
        <div className="f"><b>CSM client creation</b><small>Six steps: primary info, business details, SPOCs, contract, documents, preview</small></div>
      </div>
      <div className="tline" aria-label="Planned three months, shipped in nine">
        <div className="row"><span>Planned</span><div className="bar2" style={{ width: "33.3%" }}><span>3 months</span></div></div>
        <div className="row"><span>Shipped</span><div className="bar2 real" style={{ width: "100%" }}><span>9 months · every question found another flow</span></div></div>
      </div>
    </div>
  );
}

/* ---------------- 3. Priority is relative ---------------- */

const POSITIONS = [
  { t: "VP Engineering", client: "Client A · key account", sen: 5, tier: 3, days: 6 },
  { t: "Store manager", client: "Client B", sen: 2, tier: 2, days: 64 },
  { t: "Data analyst", client: "Client C · key account", sen: 2, tier: 3, days: 41 },
  { t: "Head of finance", client: "Client D", sen: 4, tier: 1, days: 9 },
  { t: "Warehouse lead", client: "Client E", sen: 1, tier: 1, days: 37 },
  { t: "Product designer", client: "Client F", sen: 3, tier: 2, days: 18 },
];
const MODES = {
  seniority: { label: "By seniority", key: (p: typeof POSITIONS[number]) => p.sen, verdict: "Is a VP role more urgent? Not if it opened last week." },
  client: { label: "By client", key: (p: typeof POSITIONS[number]) => p.tier, verdict: "Every client believes they're the key account." },
  days: { label: "By days open (shipped)", key: (p: typeof POSITIONS[number]) => p.days, verdict: "What shipped: open past the threshold → highest priority." },
} as const;
type Mode = keyof typeof MODES;
const THRESHOLD = 30; // illustrative

export function Priority() {
  const [mode, setMode] = useState<Mode>("seniority");
  const order = [...POSITIONS.keys()].sort((a, b) => MODES[mode].key(POSITIONS[b]) - MODES[mode].key(POSITIONS[a]));
  return (
    <div className="prio">
      <div className="gtabs" role="group" aria-label="Define priority">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{MODES[m].label}</button>
        ))}
      </div>
      <ol className="list" style={{ height: POSITIONS.length * 54, listStyle: "none", padding: 0, margin: 0 }} aria-live="polite">
        {POSITIONS.map((p, i) => {
          const rank = order.indexOf(i);
          const top = mode === "days" ? p.days > THRESHOLD : rank === 0;
          return (
            <li key={p.t} className={`pos${top ? " top" : ""}`} style={{ transform: `translateY(${rank * 54}px)` }}>
              <span className="n">{String(rank + 1).padStart(2, "0")}</span>
              <span>{p.t}</span>
              <small className="client">{p.client}</small>
              <small>{mode === "days" ? `open ${p.days} days` : mode === "client" ? "" : ""}<span className="hi">Highest</span></small>
            </li>
          );
        })}
      </ol>
      <p className="verdict">{MODES[mode].verdict}</p>
    </div>
  );
}

/* ---------------- 4. Brand colours ---------------- */

const LOOKS = {
  brief: { label: "The brief", head: "#d62828", btn: "#f2b705", open: "#24803f", hold: "#d62828", closed: "#f2b705", why: "Red header, yellow buttons. Every screen looked like an error." },
  shipped: { label: "What shipped", head: "#24803f", btn: "#24803f", open: "#24803f", hold: "#d99a06", closed: "#6b665e", why: "Green leads. Red and yellow keep their meaning: problems and warnings." },
} as const;
type Look = keyof typeof LOOKS;

// Dark text on light fills (the yellows), white on dark ones, so every label stays readable.
const ink = (hex: string) => {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#2b2100" : "#fff";
};

export function BrandColours() {
  const [look, setLook] = useState<Look>("brief");
  const L = LOOKS[look];
  return (
    <div className="brand">
      <div className="gtabs" role="group" aria-label="Compare colour use">
        {(Object.keys(LOOKS) as Look[]).map((k) => (
          <button key={k} type="button" aria-pressed={look === k} onClick={() => setLook(k)}>{LOOKS[k].label}</button>
        ))}
      </div>
      <div className="mini-ui" aria-live="polite">
        <div className="bar3" style={{ background: L.head, color: ink(L.head) }}>Requisitions</div>
        <div className="body">
          <div className="r"><span>Store manager · Client B</span><span className="badge" style={{ background: L.open, color: ink(L.open) }}>Open</span></div>
          <div className="r"><span>Data analyst · Client C</span><span className="badge" style={{ background: L.hold, color: ink(L.hold) }}>On hold</span></div>
          <div className="r"><span>Warehouse lead · Client E</span><span className="badge" style={{ background: L.closed, color: ink(L.closed) }}>Closed</span></div>
          <span className="b" style={{ background: L.btn, color: ink(L.btn) }}>Create requisition</span>
        </div>
      </div>
      <p className="why">{L.why}</p>
    </div>
  );
}

/* ---------------- 5. Stats ---------------- */

const STATS = [
  { pre: "", n: 100, suf: "+", label: "clients onboarded" },
  { pre: "", n: 600, suf: "+", label: "active recruiting partners" },
  { pre: "", n: 3000, suf: "+", label: "positions closed" },
  { pre: "", n: 6, suf: "", label: "user personas" },
  { pre: "~", n: 400, suf: "", label: "screens designed" },
  { pre: "", n: 9, suf: " months", label: "design timeline" },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1400;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => { const v = eo(clamp((now - t0) / dur)); setK(v); if (v < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="stats" ref={ref}>
      {STATS.map((s) => (
        <div className="stat" key={s.label}>
          <b aria-label={`${s.pre}${s.n.toLocaleString("en-US")}${s.suf}`}>{s.pre}{Math.round(s.n * k).toLocaleString("en-US")}{s.suf}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
