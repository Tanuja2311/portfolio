"use client";

// Case study covers. Each one is a flat, straight-on scene drawn in SVG that plays its
// story once when it scrolls into view, then holds. Reduced motion shows the final frame.
// All screens here are simplified recreations, not product screenshots.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./covers.css";

export type Kind = "rewards" | "myrcloud" | "dossier" | "urbanpark";

// Delays scale with --k, so the homepage strip can replay the same story faster.
const d = (s: number) => ({ transitionDelay: `calc(${s}s * var(--k, 1))` }) as CSSProperties;

// Where each story's "after" half sits, for the square image slot on the homepage strip.
const CARD_VIEW: Record<Kind, string> = {
  rewards: "812 50 690 800",
  myrcloud: "845 50 670 760",
  dossier: "845 50 670 760",
  urbanpark: "215 40 1170 840",
};

function Stage({ label, kind, card, children }: { label: string; kind: Kind; card?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(!!card); // cards start on their finished frame
  const [run, setRun] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (card) {
      // Replay the build whenever the card is hovered or focused.
      const host = el.closest<HTMLElement>(".card");
      if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let raf = 0;
      const replay = () => {
        cancelAnimationFrame(raf);
        setPlay(false);
        setRun((r) => r + 1);
        raf = requestAnimationFrame(() => requestAnimationFrame(() => setPlay(true)));
      };
      host.addEventListener("mouseenter", replay);
      host.addEventListener("focus", replay);
      return () => { cancelAnimationFrame(raf); host.removeEventListener("mouseenter", replay); host.removeEventListener("focus", replay); };
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [card]);
  const vb = CARD_VIEW[kind].split(" ").map(Number);
  return (
    <div ref={ref} className={`${card ? "cv cv-card quick" : "cover cv"}${play ? " play" : ""}`} role="img" aria-label={label}>
      <svg key={run} viewBox={card ? CARD_VIEW[kind] : "0 0 1600 900"} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {card ? (
          <>
            <defs><clipPath id={`cv-clip-${kind}`}><rect x={vb[0]} y={vb[1]} width={vb[2]} height={vb[3]} /></clipPath></defs>
            <g clipPath={`url(#cv-clip-${kind})`}>{children}</g>
          </>
        ) : children}
      </svg>
    </div>
  );
}

function Tag({ x, y, children, dark }: { x: number; y: number; children: string; dark?: boolean }) {
  const w = children.length * 10.6 + 34;
  return (
    <g className="pop" style={d(0.1)}>
      <rect x={x} y={y} width={w} height={36} rx={18} fill={dark ? "#151515" : "#fff"} stroke={dark ? "none" : "#d3ccbf"} />
      <text x={x + w / 2} y={y + 23.5} textAnchor="middle" className="cv-mono" fill={dark ? "#fff" : "#5c574f"}>{children}</text>
    </g>
  );
}

/* ---------- Rewards & Recognition: diary lines become calendar events ---------- */
const DIARY = ["EOTM noms · Pune by 5th", "remind HODs · Q2 award!!", "star performer → ask R?", "budget?? check w/ finance", "tenure 5 yrs · who's due"];
const EVENTS = [
  { c: 1, r: 0, t: "Nominations open", col: "#2a48d4" },
  { c: 4, r: 1, t: "Q2 award declared", col: "#1f8a5b" },
  { c: 2, r: 2, t: "Star performer", col: "#c4302b" },
  { c: 5, r: 2, t: "Budget review", col: "#d4952a" },
  { c: 0, r: 3, t: "Tenure · 5 years", col: "#7b5cc4" },
];

function Rewards() {
  const CX = 820, CY = 170, CW = 650, ROW = 132, COLW = CW / 7;
  return (
    <>
      <Tag x={120} y={70}>BEFORE · ONE DIARY</Tag>
      <Tag x={CX} y={70} dark>AFTER · AWARD CALENDAR</Tag>
      <g transform="rotate(-3 400 480)">
        <rect x={130} y={150} width={540} height={640} rx={10} fill="#fbf8f1" stroke="#d3ccbf" />
        <line x1={190} y1={150} x2={190} y2={790} stroke="#e8a9a3" strokeWidth={2} />
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={130} x2={670} y1={230 + i * 52} y2={230 + i * 52} stroke="#e7e1d5" strokeWidth={1.5} />)}
        <text x={210} y={212} className="cv-hand" fontSize={40} fill="#3d331d">Awards · don&apos;t lose this</text>
        {DIARY.map((t, i) => {
          const y = 300 + i * 104;
          return (
            <g key={t}>
              <text x={210} y={y} className="cv-hand" fontSize={36} fill="#2d2a25">{t}</text>
              <path className="strike" pathLength={1} d={`M205 ${y - 12} q 200 ${i % 2 ? 6 : -6} ${t.length * 17.2} ${i % 2 ? -4 : 3}`} stroke="#c4302b" strokeWidth={4} fill="none" strokeLinecap="round" style={d(0.6 + i * 0.42)} />
            </g>
          );
        })}
      </g>
      <path className="strike" pathLength={1} d="M690 470 C 730 430, 760 430, 800 455" stroke="#151515" strokeWidth={3} fill="none" strokeDasharray="1" style={d(0.3)} />
      <path className="pop" d="M788 440 l16 16 -22 6" stroke="#151515" strokeWidth={3} fill="none" style={d(0.5)} />
      <rect x={CX} y={CY - 20} width={CW} height={ROW * 4 + 120} rx={20} fill="#fff" stroke="#d3ccbf" />
      {["M", "T", "W", "T", "F", "S", "S"].map((l, i) => <text key={i} x={CX + COLW * i + COLW / 2} y={CY + 28} textAnchor="middle" className="cv-mono" fill="#8a857c">{l}</text>)}
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
        <rect key={`${r}-${c}`} x={CX + 16 + COLW * c} y={CY + 50 + r * ROW} width={COLW - 10} height={ROW - 12} rx={10} fill={c > 4 ? "#f6f3ec" : "#faf8f4"} />
      )))}
      {EVENTS.map((e, i) => {
        const x = CX + 16 + COLW * e.c, y = CY + 50 + e.r * ROW + 34;
        return (
          <g key={e.t} className="pop" style={d(0.85 + i * 0.42)}>
            <rect x={x} y={y} width={COLW * 2 - 10} height={56} rx={10} fill="#fff" stroke={e.col} strokeWidth={1.5} />
            <rect x={x} y={y} width={6} height={56} rx={3} fill={e.col} />
            <text x={x + 18} y={y + 34} className="cv-sans" fontSize={20} fontWeight={700} fill="#151515">{e.t}</text>
          </g>
        );
      })}
    </>
  );
}

/* ---------- MyRCloud: spreadsheet rows become a pipeline ---------- */
const STAGES = ["Sourced", "Screened", "Client review", "Offer"];
const MOVES = [{ r: 0, s: 0 }, { r: 1, s: 1 }, { r: 2, s: 0 }, { r: 3, s: 2 }, { r: 4, s: 1 }, { r: 5, s: 3 }, { r: 6, s: 0 }, { r: 7, s: 2 }];

function MyRCloud() {
  const SX = 110, SY = 160, CW = 92, RH = 58;
  const BX = 860, BY = 160, BW = 640, COL = BW / 4;
  const perStage = [0, 0, 0, 0];
  return (
    <>
      <Tag x={SX} y={70}>BEFORE · ONE GOOGLE SHEET</Tag>
      <Tag x={BX} y={70} dark>AFTER · MYRCLOUD</Tag>
      <rect x={SX} y={SY} width={CW * 6 + 2} height={RH * 10 + 2} fill="#fff" stroke="#c9c3b6" />
      {Array.from({ length: 6 }, (_, c) => <rect key={c} x={SX + 1 + c * CW} y={SY + 1} width={CW} height={RH} fill="#e3efe6" stroke="#c9c3b6" />)}
      {["Name", "Role", "Client", "Stage", "Owner", "Notes"].map((t, c) => <text key={t} x={SX + 14 + c * CW} y={SY + 36} className="cv-mono" fill="#3a3833">{t}</text>)}
      {Array.from({ length: 9 }, (_, r) => {
        const mv = MOVES.find((m) => m.r === r);
        return (
          <g key={r} className={mv ? "fly" : undefined} style={mv ? d(0.5 + MOVES.indexOf(mv) * 0.32) : undefined}>
            {Array.from({ length: 6 }, (_, c) => (
              <g key={c}>
                <rect x={SX + 1 + c * CW} y={SY + 1 + (r + 1) * RH} width={CW} height={RH} fill={mv ? "#fffbe8" : "#fff"} stroke="#e0dbd0" />
                <rect x={SX + 14 + c * CW} y={SY + 24 + (r + 1) * RH} width={c === 3 ? 44 : 30 + ((r * 7 + c * 13) % 40)} height={10} rx={5}
                  fill={c === 3 ? ["#e05a4f", "#e3b23c", "#5fae6e"][(r + c) % 3] : "#d9d4ca"} />
              </g>
            ))}
          </g>
        );
      })}
      <rect x={BX} y={BY} width={BW} height={RH * 10 + 2} rx={20} fill="#fff" stroke="#d3ccbf" />
      {STAGES.map((s, i) => (
        <g key={s}>
          <rect x={BX + 14 + i * COL} y={BY + 16} width={COL - 20} height={RH * 10 - 30} rx={14} fill="#f6f3ec" />
          <text x={BX + 30 + i * COL} y={BY + 52} className="cv-sans" fontSize={19} fontWeight={700} fill="#151515">{s}</text>
        </g>
      ))}
      {MOVES.map((m, i) => {
        const k = perStage[m.s]++;
        const x = BX + 26 + m.s * COL, y = BY + 78 + k * 118;
        return (
          <g key={i} className="pop" style={d(0.75 + i * 0.32)}>
            <rect x={x} y={y} width={COL - 44} height={100} rx={12} fill="#fff" stroke="#e0dbd0" />
            <circle cx={x + 26} cy={y + 30} r={13} fill="#bdcaf5" />
            <rect x={x + 48} y={y + 22} width={70} height={10} rx={5} fill="#3a3833" />
            <rect x={x + 16} y={y + 58} width={COL - 90} height={8} rx={4} fill="#d9d4ca" />
            <rect x={x + 16} y={y + 74} width={54} height={14} rx={7} fill={["#2a48d4", "#1f8a5b", "#d4952a", "#7b5cc4"][m.s]} opacity={0.85} />
          </g>
        );
      })}
    </>
  );
}

/* ---------- Employee Dossier: tabs that stop fitting, and one page that does ---------- */
const TABS = ["Personal", "Employment", "Bank", "Documents", "Family", "Education", "Skills", "Assets", "Medical", "Address", "Emergency", "Visa", "Payroll", "Leave", "Training", "Exit", "Awards", "Projects", "Language", "Benefits"];

function Dossier() {
  const LX = 100, LY = 170, LW = 640;
  const RX = 860, RY = 170, RW = 640;
  return (
    <>
      <Tag x={LX} y={70}>TABS · 4 FIT, 20 DON&apos;T</Tag>
      <Tag x={RX} y={70} dark>ONE PAGE · ANY NUMBER</Tag>
      <defs>
        <clipPath id="dz-clip"><rect x={LX} y={LY} width={LW} height={600} rx={20} /></clipPath>
        <linearGradient id="dz-fade" x1="0" x2="1"><stop offset="0.75" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
      </defs>
      <rect x={LX} y={LY} width={LW} height={600} rx={20} fill="#fff" stroke="#d3ccbf" />
      <g clipPath="url(#dz-clip)">
        {TABS.map((t, i) => {
          const w = t.length * 11 + 40;
          const x = LX + 24 + TABS.slice(0, i).reduce((a, s) => a + s.length * 11 + 48, 0);
          return (
            <g key={t} className={i < 4 ? undefined : "pop"} style={i < 4 ? undefined : d(0.4 + (i - 4) * 0.12)}>
              <rect x={x} y={LY + 26} width={w} height={44} rx={10} fill={i === 0 ? "#151515" : "#f3f0e9"} />
              <text x={x + w / 2} y={LY + 54} textAnchor="middle" className="cv-sans" fontSize={17} fill={i === 0 ? "#fff" : "#3a3833"}>{t}</text>
            </g>
          );
        })}
        <rect x={LX + LW - 160} y={LY + 20} width={160} height={56} fill="url(#dz-fade)" />
        <rect x={LX + 24} y={LY + 100} width={LW - 48} height={460} rx={14} fill="#faf8f4" />
        {[0, 1, 2].map((i) => <rect key={i} x={LX + 48} y={LY + 130 + i * 44} width={[280, 220, 250][i]} height={14} rx={7} fill="#e2ddd3" />)}
        <text x={LX + LW / 2} y={LY + 430} textAnchor="middle" className="cv-hand" fontSize={38} fill="#8a857c">…mostly empty</text>
      </g>
      <g className="pop" style={d(2.4)}>
        <text x={LX + LW - 30} y={LY + 108} textAnchor="end" className="cv-hand" fontSize={34} fill="#c4302b">16 tabs off-screen →</text>
      </g>

      <rect x={RX} y={RY} width={RW} height={600} rx={20} fill="#fff" stroke="#d3ccbf" />
      {TABS.slice(0, 12).map((t, i) => {
        const row = Math.floor(i / 6), col = i % 6;
        return (
          <g key={t} className="pop" style={d(0.6 + i * 0.06)}>
            <rect x={RX + 24 + col * 100} y={RY + 26 + row * 46} width={92} height={36} rx={18} fill={i === 0 ? "#2a48d4" : "#eef1fb"} />
            <text x={RX + 70 + col * 100} y={RY + 50 + row * 46} textAnchor="middle" className="cv-sans" fontSize={13} fill={i === 0 ? "#fff" : "#2a48d4"}>{t}</text>
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <g key={i} className="pop" style={d(1.5 + i * 0.3)}>
          <rect x={RX + 24} y={RY + 134 + i * 150} width={RW - 48} height={134} rx={14} fill="#faf8f4" stroke="#ece6da" />
          <text x={RX + 48} y={RY + 172 + i * 150} className="cv-sans" fontSize={20} fontWeight={700} fill="#151515">{TABS[i]}</text>
          <path d={`M${RX + RW - 70} ${RY + 160 + i * 150} l14 -14 6 6 -14 14 h-6z`} fill="none" stroke="#2a48d4" strokeWidth={2} />
          {[0, 1].map((k) => <rect key={k} x={RX + 48 + k * 280} y={RY + 200 + i * 150} width={220} height={12} rx={6} fill="#e2ddd3" />)}
          {[0, 1].map((k) => <rect key={k} x={RX + 48 + k * 280} y={RY + 226 + i * 150} width={160} height={12} rx={6} fill="#ece7dd" />)}
        </g>
      ))}
    </>
  );
}

/* ---------- UrbanPark: three verification layers land on the listing ---------- */
const LAYERS = [
  { t: "Identity", s: "ID + face match" },
  { t: "Vehicle", s: "Plate, make, model" },
  { t: "Property", s: "Street View match" },
];
const G = "#1f6b4f";

function UrbanPark() {
  const PX = 250, PY = 70, PW = 380, PH = 770;
  return (
    <>
      <rect x={PX} y={PY} width={PW} height={PH} rx={56} fill="#111" />
      <rect x={PX + 14} y={PY + 14} width={PW - 28} height={PH - 28} rx={44} fill="#fff" />
      <rect x={PX + 14} y={PY + 14} width={PW - 28} height={290} rx={44} fill="#9fb4a9" />
      <rect x={PX + 14} y={PY + 200} width={PW - 28} height={104} fill="#6f8a7d" />
      <rect x={PX + 70} y={PY + 230} width={240} height={56} rx={10} fill="#c9d6cf" opacity={0.7} />
      <text x={PX + 44} y={PY + 356} className="cv-sans" fontSize={28} fontWeight={700} fill="#151515">Driveway on Pine St</text>
      <text x={PX + 44} y={PY + 392} className="cv-sans" fontSize={18} fill="#8a857c">Weekdays · covered · 0.3 mi</text>
      <g className="glow" style={d(2.1)}>
        <rect x={PX + 44} y={PY + 418} width={196} height={40} rx={20} fill="#e6e2d9" />
        <text x={PX + 142} y={PY + 444} textAnchor="middle" className="cv-sans" fontSize={16} fontWeight={700} fill="#8a857c">Not verified yet</text>
      </g>
      <g className="pop" style={d(2.1)}>
        <rect x={PX + 44} y={PY + 418} width={196} height={40} rx={20} fill="#d8ece3" />
        <text x={PX + 142} y={PY + 444} textAnchor="middle" className="cv-sans" fontSize={16} fontWeight={700} fill={G}>✓ 3-layer verified</text>
      </g>
      {[0, 1].map((i) => <rect key={i} x={PX + 44} y={PY + 490 + i * 30} width={[260, 200][i]} height={12} rx={6} fill="#e2ddd3" />)}
      <rect x={PX + 44} y={PY + PH - 130} width={PW - 88} height={64} rx={16} fill={G} />
      <text x={PX + PW / 2} y={PY + PH - 90} textAnchor="middle" className="cv-sans" fontSize={20} fontWeight={700} fill="#fff">Request to book</text>

      {LAYERS.map((l, i) => {
        const x = 820, y = 170 + i * 200;
        return (
          <g key={l.t}>
            <path className="strike" pathLength={1} d={`M${x} ${y + 70} C ${x - 90} ${y + 70}, ${PX + PW + 90} ${PY + 438}, ${PX + 244} ${PY + 438}`} stroke={G} strokeWidth={2.5} strokeDasharray="1" fill="none" opacity={0.5} style={d(0.9 + i * 0.4)} />
            <g className="drop" style={d(0.4 + i * 0.4)}>
              <rect x={x} y={y} width={520} height={140} rx={22} fill="#fff" stroke="#d3ccbf" />
              <circle cx={x + 74} cy={y + 70} r={38} fill="#d8ece3" />
              <path d={`M${x + 56} ${y + 71} l12 12 24 -26`} stroke={G} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x={x + 138} y={y + 64} className="cv-sans" fontSize={30} fontWeight={700} fill="#151515">{l.t}</text>
              <text x={x + 138} y={y + 98} className="cv-sans" fontSize={20} fill="#5c574f">{l.s}</text>
              <text x={x + 490} y={y + 64} textAnchor="end" className="cv-mono" fill="#8a857c">0{i + 1}</text>
            </g>
          </g>
        );
      })}
    </>
  );
}

const LABELS: Record<Kind, string> = {
  rewards: "A handwritten diary of award reminders, crossed out line by line as each one becomes an event on a shared award calendar.",
  myrcloud: "Rows from a crowded Google Sheet move into a four-stage candidate pipeline: sourced, screened, client review, offer.",
  dossier: "Twenty tabs overflow a tab bar while the same twenty sections fit on one scrolling page with section chips.",
  urbanpark: "A driveway listing on a phone receives three verification layers, identity, vehicle and property, and becomes 3-layer verified.",
};

export function CaseCover({ kind, card }: { kind: Kind; card?: boolean }) {
  return (
    <Stage label={LABELS[kind]} kind={kind} card={card}>
      {kind === "rewards" && <Rewards />}
      {kind === "myrcloud" && <MyRCloud />}
      {kind === "dossier" && <Dossier />}
      {kind === "urbanpark" && <UrbanPark />}
    </Stage>
  );
}
