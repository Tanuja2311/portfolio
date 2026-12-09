"use client";

// Employee Dossier: interactive moments.
// 1. ConfigScene: as you scroll, a client's dossier grows from 4 to 20 sections.
//    The tabbed layout breaks (empty when sparse, no room when dense); one page just grows.
// 2. EditDemo: the old "Update details" button versus per-section pencils and a side drawer,
//    with a role switch showing that read-only sections simply have no pencil.
// Section names and field values are illustrative.

import { useEffect, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const SECTIONS = [
  "Personal details", "Contact", "Bank details", "Employment", "Address", "Family", "Emergency contacts",
  "Identity documents", "Education", "Previous employers", "Skills", "Certifications", "Languages",
  "Assets", "Insurance", "Nominees", "Visa and travel", "Training", "Custom fields", "Exit details",
];

/* ---------------- 1. Configurability ---------------- */

export function ConfigScene() {
  const track = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(4);
  const [cap, setCap] = useState(0);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cp = 0, raf = 0, lastN = 4, lastCap = 0;
    const render = (p: number) => {
      const nn = Math.round(4 + 16 * eio(seg(p, 0.28, 0.78)));
      if (nn !== lastN) { lastN = nn; setN(nn); }
      const c = p < 0.28 ? 0 : p < 0.82 ? 1 : 2;
      if (c !== lastCap) { lastCap = c; setCap(c); }
      const el = inner.current;
      if (el) {
        const view = el.parentElement?.clientHeight ?? 200;
        const over = Math.max(0, el.scrollHeight - view);
        el.style.transform = `translateY(${-over * seg(p, 0.45, 0.95)}px)`;
      }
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

  const shown = SECTIONS.slice(0, n);
  const overflow = n > 5;
  const sparse = n <= 4;

  return (
    <section className="config" ref={track} aria-label="Why tabs broke and one page didn't">
      <div className="pin">
        <div className="cap" aria-live="polite">
          <p className={cap === 0 ? "" : "off"}>One client configures <em>four sections.</em></p>
          <p className={cap === 1 ? "" : "off"}>Another configures <em>twenty.</em></p>
          <p className={cap === 2 ? "" : "off"}>Tabs broke both times. <em>One page didn&apos;t.</em></p>
        </div>
        <div className="mocks" role="img" aria-label={`A dossier with ${n} sections shown two ways: as tabs, which run out of room, and as one scrolling page, which simply grows.`}>
          <div className="mock">
            <div className="k"><span>Tabs · explored first</span><b className="bad">{sparse ? "mostly empty" : overflow ? `${n - 5} tabs don't fit` : ""}</b></div>
            <div className="screen">
              <div className="hdr"><span className="av" /><div style={{ flex: 1, display: "grid", gap: 5 }}><div className="ln" style={{ width: "50%" }} /><div className="ln" style={{ width: "30%" }} /></div></div>
              <div className="tabsrow">
                {shown.map((s, i) => <span key={s} className={`t${i === 0 ? " on" : ""}${i >= 5 ? " over" : ""}`}>{s.split(" ")[0]}</span>)}
              </div>
              <div className="tabbody">
                <div className="field"><div className="ln" /><div className="ln" style={{ width: "60%" }} /></div>
              </div>
              <div className="empty" style={{ opacity: sparse ? 1 : 0 }}>one custom field. a whole empty page.</div>
              <div className="flag" style={{ opacity: overflow ? 1 : 0 }}>no room →</div>
            </div>
          </div>
          <div className="mock">
            <div className="k"><span>One page · shipped</span><b className="good">just grows</b></div>
            <div className="screen">
              <div className="hdr"><span className="av" /><div style={{ flex: 1, display: "grid", gap: 5 }}><div className="ln" style={{ width: "50%" }} /><div className="ln" style={{ width: "30%" }} /></div></div>
              <div className="chipsrow">{shown.map((s) => <span key={s}>{s}</span>)}</div>
              <div className="scrollview">
                <div className="inner" ref={inner}>
                  {shown.map((s) => (
                    <div className="scard" key={s}>
                      <div className="tt">{s}<i aria-hidden="true">✎</i></div>
                      <div className="ln" style={{ width: "70%" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="count"><b>{n}</b> sections configured</div>
        <p className="illus">Illustrative sections.</p>
      </div>
    </section>
  );
}

/* ---------------- 2. Editing: before and after ---------------- */

type Sec = { name: string; vals: string[]; employeeCanEdit: boolean };
const SECS: Sec[] = [
  { name: "Personal details", vals: ["DOB 12 Mar", "Nationality: Indian"], employeeCanEdit: true },
  { name: "Contact", vals: ["+91 98xxx xxx21", "Primary"], employeeCanEdit: true },
  { name: "Bank details", vals: ["Savings · ending 2381", "Primary"], employeeCanEdit: true },
  { name: "Employment", vals: ["Joined 2021", "Grade M2"], employeeCanEdit: false },
];

export function EditDemo() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [role, setRole] = useState<"employee" | "hr">("employee");
  const [drawer, setDrawer] = useState<Sec | null>(null);
  const [toast, setToast] = useState("");
  const [why, setWhy] = useState("One button between sections. Does it save this one, or the whole page?");
  const timer = useRef<number>(0);

  const flash = (msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 1800);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const switchMode = (m: "before" | "after") => {
    setMode(m); setDrawer(null); setToast("");
    setWhy(m === "before" ? "One button between sections. Does it save this one, or the whole page?" : role === "employee" ? "No pencil on Employment. No lock either. It just reads as a record." : "HR can edit everything, one section at a time.");
  };
  const switchRole = (r: "employee" | "hr") => {
    setRole(r); setDrawer(null);
    setWhy(r === "employee" ? "No pencil on Employment. No lock either. It just reads as a record." : "HR can edit everything, one section at a time.");
  };

  return (
    <div className="editdemo">
      <div className="bar4">
        <div className="gtabs" role="group" aria-label="Compare editing">
          <button type="button" aria-pressed={mode === "before"} onClick={() => switchMode("before")}>Before</button>
          <button type="button" aria-pressed={mode === "after"} onClick={() => switchMode("after")}>After</button>
        </div>
        {mode === "after" && (
          <div className="role-sel" role="group" aria-label="Viewing as">
            <span>Viewing as</span>
            <button type="button" aria-pressed={role === "employee"} onClick={() => switchRole("employee")}>Employee</button>
            <button type="button" aria-pressed={role === "hr"} onClick={() => switchRole("hr")}>HR admin</button>
          </div>
        )}
      </div>

      <div className="page">
        {SECS.slice(0, 2).map((s) => <SecCard key={s.name} s={s} mode={mode} role={role} onEdit={setDrawer} />)}
        {mode === "before" && (
          <button className="oldbtn" type="button" onClick={() => { flash("Details updated successfully"); setWhy("Nothing changed. It said it saved anyway."); }}>Update details</button>
        )}
        {SECS.slice(2).map((s) => <SecCard key={s.name} s={s} mode={mode} role={role} onEdit={setDrawer} />)}

        <div className={`drawer${drawer ? " open" : ""}`} role="dialog" aria-label={drawer ? `Edit ${drawer.name}` : undefined} aria-hidden={!drawer}>
          {drawer && (
            <>
              <b style={{ fontSize: 14 }}>Edit {drawer.name.toLowerCase()}</b>
              {drawer.vals.map((v, i) => (
                <label key={i}>Field {i + 1}<input defaultValue={v} /></label>
              ))}
              <button className="save" type="button" onClick={() => { const name = drawer.name; setDrawer(null); flash(`${name} saved`); setWhy("One section, one drawer, one clear save."); }}>Save</button>
            </>
          )}
        </div>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
      <p className="why">{why}</p>
    </div>
  );
}

function SecCard({ s, mode, role, onEdit }: { s: Sec; mode: "before" | "after"; role: "employee" | "hr"; onEdit: (s: Sec) => void }) {
  const canEdit = mode === "after" && (role === "hr" || s.employeeCanEdit);
  return (
    <div className="sec">
      <div className="tt">
        {s.name}
        {canEdit && (
          <button className="pencil" type="button" aria-label={`Edit ${s.name}`} onClick={() => onEdit(s)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
          </button>
        )}
      </div>
      <div className="vals">{s.vals.map((v) => <span key={v}>{v}</span>)}</div>
    </div>
  );
}
