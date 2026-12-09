// A black coffee cup ring, drawn in SVG: an uneven brown ring that is darker at its rim,
// with a gap, two pooled patches, a few drips and specks. Deterministic, so server and
// client render the same thing.

type Props = { id: string; className?: string };

const TAU = Math.PI * 2;
const CX = 200, CY = 200, R = 128;
const GAP_FROM = 2.55, GAP_TO = 2.78; // radians, clockwise from 3 o'clock: around 8 o'clock

// Ring thickness around the circle: heavier top-left, thin and broken lower-left like a real ring.
function width(t: number) {
  return 9 + 4.5 * Math.sin(3 * t + 1.2) + 2.5 * Math.sin(7 * t + 0.4) + 3.5 * Math.max(0, Math.cos(t - 3.9));
}
function wobble(t: number) {
  return 3 * Math.sin(5 * t + 0.7) + 1.6 * Math.sin(11 * t + 2.1);
}
const pt = (t: number, r: number) => `${(CX + r * Math.cos(t)).toFixed(1)} ${(CY + r * Math.sin(t)).toFixed(1)}`;

function band(from: number, to: number, outerPad = 0, innerPad = 0) {
  const n = 120, outer: string[] = [], inner: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const r = R + wobble(t), w = width(t);
    outer.push(pt(t, r + w / 2 + outerPad));
    inner.unshift(pt(t, r - w / 2 - innerPad));
  }
  return `M${outer.join(" L")} L${inner.join(" L")} Z`;
}
function rim(from: number, to: number, side: 1 | -1) {
  const n = 120, p: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    p.push(pt(t, R + wobble(t) + (side * width(t)) / 2));
  }
  return `M${p.join(" L")}`;
}

// Ring runs the long way round, from the end of the gap back to its start.
const A = GAP_TO, B = GAP_FROM + TAU;

const DRIPS = [
  { x: 58, y: 262, r: 15 }, { x: 74, y: 276, r: 11 }, { x: 108, y: 232, r: 7 },
  { x: 92, y: 168, r: 9 }, { x: 118, y: 112, r: 5 }, { x: 150, y: 372, r: 12 },
];
const SPECKS = [[70, 92], [88, 80], [60, 210], [44, 240], [102, 300], [330, 56], [372, 150], [176, 346], [204, 386], [40, 286]];

export function CoffeeRing({ id, className }: Props) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <filter id={`${id}-edge`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves={3} seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
        </filter>
        <filter id={`${id}-mottle`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed="3" result="m" />
          <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -0.35" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
        </filter>
        <radialGradient id={`${id}-drop`}>
          <stop offset="0" stopColor="#d9b48c" stopOpacity=".35" />
          <stop offset=".72" stopColor="#c08957" stopOpacity=".55" />
          <stop offset="1" stopColor="#8f4f27" stopOpacity=".85" />
        </radialGradient>
      </defs>

      <g filter={`url(#${id}-edge)`}>
        {/* faint wash inside the ring */}
        <circle cx={CX} cy={CY} r={R - 6} fill="#c69a6c" opacity=".05" />
        {/* the ring body, then a mottled lighter layer, then the dark rims coffee leaves as it dries */}
        <path d={band(A, B)} fill="#b8763f" opacity=".72" />
        <path d={band(A, B, -2, -2)} fill="#d3a678" opacity=".5" filter={`url(#${id}-mottle)`} />
        <path d={rim(A, B, 1)} fill="none" stroke="#7e3f1c" strokeWidth={2.2} opacity=".75" />
        <path d={rim(A + 0.05, B - 0.05, -1)} fill="none" stroke="#8f4c25" strokeWidth={1.4} opacity=".55" />
        {/* pooled patches: a pale one at 1 o'clock, a dark smear at 10 o'clock */}
        <ellipse cx={CX + (R + 4) * Math.cos(-0.42)} cy={CY + (R + 4) * Math.sin(-0.42)} rx={15} ry={34}
          transform={`rotate(${(-0.42 * 180) / Math.PI} ${CX + (R + 4) * Math.cos(-0.42)} ${CY + (R + 4) * Math.sin(-0.42)})`}
          fill="#d8b48d" opacity=".5" stroke="#9a5a30" strokeOpacity=".45" strokeWidth={1.4} />
        <path d={band(3.55, 4.05, 2, 3)} fill="#93491f" opacity=".45" />
        {/* the ring breaking up into a short tail inside the gap */}
        <path d={band(2.6, 2.7, -3, -3)} fill="#b8763f" opacity=".35" />
      </g>

      {DRIPS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={`url(#${id}-drop)`} filter={`url(#${id}-edge)`} />
      ))}
      {SPECKS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.9 + (i % 3) * 0.6} fill="#a2643a" opacity={0.35 + (i % 4) * 0.12} />
      ))}
    </svg>
  );
}
