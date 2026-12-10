"use client";

// UrbanPark: interactive moments.
// 1. SystemStack: scroll takes the listing screen apart into primitives, semantic tokens and
//    components, then back. At the end, visitors change one primitive and everything follows.
// 2. TrustBadge: a single "Verified" check versus three visible layers.
// 3. Overstay: the UPark Assist overstay flow, step by step.
// Screens are simplified recreations; times and values are illustrative.

import { useEffect, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eo = (t: number) => 1 - Math.pow(1 - t, 3);

/* ---------------- 1. The system behind the screen ---------------- */

const RAMPS = ["var(--up-brand)", "#6b6f6d", "#a08c6a", "#2f6fd0", "#c8423a", "#d4952a", "#2f9488", "#7b5cc4", "#3d3a35"];
const STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const SEMANTIC = [
  ["action.primary", "brand.70", true], ["action.primary.soft", "brand.10", true], ["status.verified", "brand.70", true],
  ["text.primary", "neutral.90", false], ["text.muted", "gray.60", false], ["surface.base", "sand.10", false],
  ["border.subtle", "sand.30", false], ["status.warning", "amber.60", false], ["status.error", "red.60", false],
] as const;
const CAPS = [
  { h: <>Before a single screen, <em>a system.</em></>, p: "I built the token foundation first. Scroll to take the listing screen apart." },
  { h: <>95 primitives. <em>29 semantic tokens.</em></>, p: "Nine colour ramps on a 10 to 100 scale. Semantic tokens alias the primitives, so no component ever uses a raw colour." },
  { h: <>Components, <em>then screens.</em></>, p: "Buttons, inputs, badges and toggles built from those tokens, then assembled into the listing." },
  { h: <>Change one primitive. <em>Everything follows.</em></>, p: "That's the point of the two tiers. Try it." },
];

export function SystemStack() {
  const track = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState(0);
  const [alt, setAlt] = useState(false);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stack = t.querySelector<HTMLElement>(".stack3d")!;
    const layers = Array.from(t.querySelectorAll<HTMLElement>(".lay"));
    const pin = t.querySelector<HTMLElement>(".pin")!;
    const labels = Array.from(t.querySelectorAll<HTMLElement>(".laylabel"));
    let cp = 0, raf = 0, last = 0;
    const render = (p: number) => {
      const tilt = eio(seg(p, 0.04, 0.22)) * (1 - eio(seg(p, 0.7, 0.86)));
      const spread = eio(seg(p, 0.16, 0.42)) * (1 - eio(seg(p, 0.68, 0.84)));
      stack.style.transform = `rotateX(${tilt * 56}deg) rotateZ(${tilt * -30}deg) scale(${1 - tilt * 0.14})`;
      const gap = innerWidth < 900 ? 125 : 130;
      layers.forEach((el, i) => {
        el.style.transform = `translateZ(${(i - 1.5) * gap * spread}px)`;
        if (i === 1 || i === 2) el.style.opacity = String(Math.min(1, spread * 1.6));
      });
      // Flat labels beside the stack, following each layer's projected position.
      const pr = pin.getBoundingClientRect(), show = eo(seg(spread, 0.6, 1));
      layers.forEach((el, i) => {
        const lab = labels[i];
        if (!lab) return;
        const r = el.getBoundingClientRect();
        const x = Math.min(r.right - pr.left + 18, pr.width - lab.offsetWidth - 12); // stay inside the scene
        lab.style.transform = `translate(${x}px, ${r.top + r.height * 0.42 - pr.top}px)`;
        lab.style.opacity = String(show);
      });
      const c = p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.76 ? 2 : 3;
      if (c !== last) { last = c; setCap(c); }
    };
    const frame = () => {
      const r = t.getBoundingClientRect();
      const p = clamp(-r.top / (t.offsetHeight - innerHeight));
      cp += (p - cp) * 0.1;
      render(cp);
      raf = requestAnimationFrame(frame);
    };
    if (reduce) render(1); else raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const brand = alt ? "#2a48d4" : "#1f6b4f";
  const soft = alt ? "#dfe5fb" : "#d8ece3";

  return (
    <section className="sys" ref={track} aria-label="The design system behind the UrbanPark listing screen">
      <div className="pin">
        <div className="cap" aria-live="polite">
          {CAPS.map((c, i) => (
            <div key={i} className={cap === i ? "" : "off"} aria-hidden={cap !== i}>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
              {i === 3 && (
                <button className="swap" type="button" tabIndex={cap === 3 ? 0 : -1} onClick={() => setAlt((a) => !a)} style={{ ["--up-brand" as string]: brand } as React.CSSProperties}>
                  <i aria-hidden="true" />{alt ? "Change brand.70 back to green" : "Change brand.70 to blue"}
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="laylabels" aria-hidden="true">
          {["Primitives", "Semantic tokens", "Components", "Screen"].map((l) => <span key={l} className="laylabel">{l}</span>)}
        </div>
        <div className="scene3d">
          <div className="stack3d" role="img" aria-label="The listing screen separates into four layers: colour primitives, semantic tokens, components and the finished screen."
            style={{ ["--up-brand" as string]: brand, ["--up-brand-soft" as string]: soft } as React.CSSProperties}>
            <div className="lay l-prim">
              {RAMPS.flatMap((base, r) => STEPS.map((s) => (
                <i key={`${r}-${s}`} style={{ background: `color-mix(in srgb, ${base} ${s}%, #ffffff)` }} />
              )))}
              <span className="lbl">9 ramps on a 10 to 100 scale · 95 primitives in all</span>
            </div>
            <div className="lay l-sem">
              {SEMANTIC.map(([name, ref, isBrand]) => (
                <div key={name}><span>{name}</span><b><i style={{ background: isBrand ? (ref === "brand.10" ? soft : brand) : "#b9b2a4" }} />{ref}</b></div>
              ))}
            </div>
            <div className="lay l-comp">
              <div className="ub">List your driveway</div>
              <div className="ub ghost">Preview listing</div>
              <div className="uin">Street address</div>
              <div className="ubadges"><span className="ubadge">ID verified</span><span className="ubadge">Vehicle</span><span className="ubadge">Property</span></div>
              <div className="utoggle" aria-hidden="true" />
            </div>
            <div className="lay l-screen">
              <div className="ph2" />
              <div className="bd">
                <div className="h5">Driveway on Pine St</div>
                <div className="meta2">Weekdays 8am to 6pm · covered</div>
                <div className="ubadges"><span className="ubadge">3-layer verified</span></div>
                <div className="row2"><span>Suggested range</span><b>from nearby listings</b></div>
                <div className="ub" style={{ marginTop: "auto" }}>Publish listing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 2. Trust badge ---------------- */

const TIERS = [
  { id: "identity", name: "Identity", short: "ID + face match", info: "Government ID upload and a face match, so you know who is parking." },
  { id: "vehicle", name: "Vehicle", short: "Plate, make, model", info: "Plate number, make and model, so you know which car to expect." },
  { id: "property", name: "Property", short: "Street View match", info: "Address confirmed with a Street View match, so the driveway is real." },
];

export function TrustBadge() {
  const [mode, setMode] = useState<"binary" | "tiers">("binary");
  const [tier, setTier] = useState("identity");
  const info = TIERS.find((x) => x.id === tier)!.info;
  return (
    <div className="trust">
      <div className="gtabs" role="group" aria-label="Compare verification badges">
        <button type="button" aria-pressed={mode === "binary"} onClick={() => setMode("binary")}>One checkmark</button>
        <button type="button" aria-pressed={mode === "tiers"} onClick={() => setMode("tiers")}>Three layers (shipped)</button>
      </div>
      <div className="listing">
        <div><div className="t">Driveway on Pine St</div><div className="s2">0.3 mi from your destination</div></div>
        {mode === "binary" ? (
          <>
            <span className="vchk">✓ Verified</span>
            <p className="tierinfo">Verified... what, exactly? The person, the car or the address?</p>
          </>
        ) : (
          <>
            <div className="tiers">
              {TIERS.map((x) => (
                <button key={x.id} type="button" className="tier" aria-pressed={tier === x.id} onClick={() => setTier(x.id)}>
                  <b>✓ {x.name}</b><small>{x.short}</small>
                </button>
              ))}
            </div>
            <p className="tierinfo" aria-live="polite">{info}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- 3. UPark Assist overstay ---------------- */

const OSTEPS = [
  { msg: <>The booking ended at 3:00 pm. Is the car still there?</>, primary: "Open UPark Assist", car: true },
  { msg: <>Live snapshot: <b>the driveway is still occupied.</b> No walking outside to check.</>, primary: "Check again later", car: true },
  { msg: <>Follow-up snapshot: the driveway looks empty. <b>Can you confirm?</b> A wrong camera read is the one thing worth catching before money moves.</>, primary: "Confirm it's empty", car: false },
  { msg: <>Overstay: 42 minutes. The penalty is calculated and applied automatically, <b>charged to the renter, not you.</b></>, primary: "Replay", car: false },
];

export function Overstay() {
  const [step, setStep] = useState(0);
  const s = OSTEPS[step];
  return (
    <div className="assist">
      <div className="cam" role="img" aria-label={s.car ? "Camera snapshot: a car is parked in the driveway" : "Camera snapshot: the driveway is empty"}>
        <span className="live"><i />{step === 0 ? "Camera" : "Live"}</span>
        <div className="drive" />
        <div className={`car${s.car ? "" : " gone"}`} />
      </div>
      <p className="msg" aria-live="polite">{s.msg}</p>
      <div className="ctl">
        <button type="button" onClick={() => setStep((step + 1) % OSTEPS.length)}>{s.primary}</button>
        {step > 0 && step < 3 && <button className="sec2" type="button" onClick={() => setStep(step - 1)}>Back</button>}
        <span className="dots" aria-hidden="true">{OSTEPS.map((_, i) => <i key={i} className={i <= step ? "on" : ""} />)}</span>
      </div>
      <p className="illus">Times are illustrative.</p>
    </div>
  );
}
