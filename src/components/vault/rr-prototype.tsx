"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import "./rr-prototype.css";

/**
 * A guided, clickable walk through the core Rewards & Recognition loop:
 * admin schedules an award → nominator nominates → CHRO approves → everyone sees it.
 * A simplified recreation of the ZingHR UI with placeholder data, not the full product.
 */

type Step = 0 | 1 | 2 | 3 | 4 | 5;
const ROLES = [
  { n: 1, who: "Admin", does: "schedules" },
  { n: 2, who: "Nominator", does: "nominates" },
  { n: 3, who: "CHRO", does: "approves" },
  { n: 4, who: "Everyone", does: "sees it" },
];
// which role chip each step belongs to
const ROLE_OF: Record<Step, number> = { 0: 0, 1: 0, 2: 0, 3: 1, 4: 2, 5: 3 };

const BADGES = [
  { id: "star", name: "Star Performer", c: "#f2a33a" },
  { id: "champ", name: "Product Champion", c: "#e2574c" },
  { id: "solve", name: "Solution Maker", c: "#3f7fe0" },
  { id: "team", name: "Team Player", c: "#2fa36b" },
];
const PEOPLE = [
  { id: "anusha", name: "Anusha Singh", role: "Software Engineer", ini: "AS", c: "#7b6cf6" },
  { id: "shubh", name: "Shubh Acharya", role: "Service Executive", ini: "SA", c: "#e08a3c" },
  { id: "susan", name: "Susan Tjoe", role: "Operations Analyst", ini: "ST", c: "#2a9d8f" },
];
const REASONS = [
  "Shipped the payroll fix two days early and helped two teammates finish theirs.",
  "Stayed with a difficult client migration until every record matched.",
  "Mentored our two new joiners through their first release.",
];

const NOTES: Record<Step, { title: string; body: string }> = {
  0: { title: "This used to be a diary", body: "The admin tracked every award in a phone calendar and a paper notebook. Now every nomination window lives here, for any admin to see." },
  1: { title: "Setup in one place", body: "Badge, dates, who nominates and who approves, set once. Before, all of this lived in one person's memory." },
  2: { title: "Reminders replace memory", body: "The calendar now shows the window and nudges nominators automatically. Nobody has to remember to chase them." },
  3: { title: "Nominate within your scope", body: "Nominators only see people in their own group. That was the pivot: nominations start at team level, not with the CHRO." },
  4: { title: "The final jury", body: "Like an award ceremony: nominators shortlist, the CHRO decides. Budget sits right next to the decision, so spend is never a surprise." },
  5: { title: "Recognition people can see", body: "Approved awards land on everyone's home feed and the leaderboard. Recognition only works if it's visible." },
};

export function RrPrototype() {
  const [step, setStep] = useState<Step>(0);
  const [badge, setBadge] = useState<string | null>(null);
  const [nominee, setNominee] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [approved, setApproved] = useState(false);
  const [claps, setClaps] = useState(24);
  const [clapped, setClapped] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const live = useRef<HTMLParagraphElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const say = (m: string) => { if (toastT.current) clearTimeout(toastT.current); setToast(m); toastT.current = setTimeout(() => setToast(null), 2600); };

  const b = BADGES.find((x) => x.id === badge) ?? BADGES[0];
  const p = PEOPLE.find((x) => x.id === nominee) ?? PEOPLE[0];

  const go = (s: Step, msg?: string) => {
    setStep(s); setErr(null);
    if (msg) say(msg); else setToast(null);
    track("prototype_step", { step: s });
    if (!started.current) { started.current = true; track("prototype_start", {}); }
    // keep the app frame in view on small screens
    requestAnimationFrame(() => {
      const f = frame.current; if (!f) return;
      const top = f.getBoundingClientRect().top;
      if (top < 0) scrollTo({ top: scrollY + top - 80, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      f.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true });
    });
  };

  useEffect(() => { if (live.current) live.current.textContent = `Step ${ROLE_OF[step] + 1} of 4: ${NOTES[step].title}`; }, [step]);

  const restart = () => {
    setBadge(null); setNominee(null); setReason(""); setApproved(false); setClaps(24); setClapped(false);
    go(0); track("prototype_restart", {});
  };

  return (
    <div className="rrp">
      <ol className="rrp-roles" aria-label="Progress">
        {ROLES.map((r, i) => {
          const cur = ROLE_OF[step] === i, done = ROLE_OF[step] > i;
          return (
            <li key={r.n} className={cur ? "rp-cur" : done ? "rp-done" : ""} aria-current={cur ? "step" : undefined}>
              <span className="n">{done ? "✓" : r.n}</span><span><b>{r.who}</b> {r.does}</span>
            </li>
          );
        })}
      </ol>

      <div className="rrp-stage">
        <div className="rrp-app" ref={frame}>
          <div className="rrp-top">
            <span className="rrp-logo">Zing<b>HR</b></span>
            <span className="rrp-title">{step <= 2 ? "RNR Settings" : step === 3 ? "Nominate" : step === 4 ? "Approvals" : "My Home"}</span>
            <span className="rrp-me">{["Admin", "Admin", "Admin", "Priya · Manager", "Rahul · CHRO", "Anusha · Employee"][step]}</span>
          </div>
          <div className="rrp-crumb">Dashboard › Rewards &amp; Recognition › {step <= 2 ? "Award Calendar" : step === 3 ? "Nominate" : step === 4 ? "Pending approvals" : "Home"}</div>
          <div className="rrp-body">
            <nav className="rrp-rail" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i === [1, 1, 1, 2, 3, 0][step] ? "rp-on" : ""} />)}</nav>

            <div className={`rrp-main s${step}`}>
              {/* 0–2: calendar (with the create modal on top in 1) */}
              {step <= 2 && (
                <div className="rp-cal">
                  <div className="rp-cal-head"><span>‹ This week ›</span><span className="rp-seg"><i>Day</i><i className="rp-on">Week</i><i>Month</i></span></div>
                  <div className="rp-cal-grid">
                    {["Mon 1", "Tue 2", "Wed 3", "Thu 4", "Fri 5"].map((d, i) => (
                      <div className="rp-cal-col" key={d}>
                        <div className="rp-cal-day">{d}</div>
                        {i === 0 && <div className="rp-ev rp-blue">Employee of the Month<small>Nominations begin</small></div>}
                        {i === 3 && <div className="rp-ev rp-green">Team Player<small>Award approved</small></div>}
                        {i === 4 && <div className="rp-ev rp-amber">Helping Hand<small>Declared</small></div>}
                        {i === 2 && step === 0 && (
                          <button type="button" className="rp-slot" data-focus onClick={() => go(1)} aria-label="Empty slot on Wednesday. Schedule a new award here">
                            <span>+</span><em>Schedule an award</em>
                          </button>
                        )}
                        {i === 2 && step === 2 && <div className="rp-ev rp-purple rp-pop">{b.name}<small>Nominations open · reminder set</small></div>}
                      </div>
                    ))}
                  </div>
                  {step === 2 && (
                    <div className="rp-cal-next">
                      <span>Nominations are open. Priya, a manager, just got a reminder.</span>
                      <button type="button" className="rp-btn" data-focus onClick={() => go(3)}>See it as Priya →</button>
                    </div>
                  )}
                </div>
              )}

              {step === 1 && (
                <div className="rp-modal" role="dialog" aria-label="Create award">
                  <div className="rp-modal-head">Create Nomination Award<span className="rp-steps"><i className="rp-on">1</i><i className="rp-on">2</i><i className="rp-on">3</i></span></div>
                  <div className="rp-field">
                    <label id="rrp-badge">Pick a badge</label>
                    <div className="rp-badges" role="radiogroup" aria-labelledby="rrp-badge">
                      {BADGES.map((x, i) => (
                        <button key={x.id} type="button" role="radio" aria-checked={badge === x.id} className={badge === x.id ? "rp-on" : ""} data-focus={i === 0 ? true : undefined} onClick={() => { setBadge(x.id); setErr(null); }}>
                          <Medal c={x.c} /><span>{x.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rp-row2">
                    <div className="rp-field"><label>Nomination window</label><div className="rp-fake">3 Mar → 10 Mar</div></div>
                    <div className="rp-field"><label>Frequency</label><div className="rp-fake">Monthly</div></div>
                  </div>
                  <div className="rp-row2">
                    <div className="rp-field"><label>Who nominates</label><div className="rp-chips"><span>Managers</span><span>Product owners</span></div></div>
                    <div className="rp-field"><label>Final approver</label><div className="rp-chips"><span>CHRO</span></div></div>
                  </div>
                  {err && <p className="rp-err" role="alert">{err}</p>}
                  <div className="rp-modal-foot">
                    <button type="button" className="rp-btn rp-ghost" onClick={() => go(0)}>Cancel</button>
                    <button type="button" className="rp-btn" onClick={() => badge ? go(2, "Award scheduled. Nominators will be reminded.") : setErr("Pick a badge first.")}>Schedule award</button>
                  </div>
                </div>
              )}

              {/* 3: nominate */}
              {step === 3 && (
                <div className="rp-nom">
                  <div className="rp-nom-head"><Medal c={b.c} /><div><b>{b.name}</b><small>Nominations close 10 Mar · your group: Engineering</small></div></div>
                  <div className="rp-field">
                    <label id="rrp-who">Who deserves it?</label>
                    <div className="rp-people" role="radiogroup" aria-labelledby="rrp-who">
                      {PEOPLE.map((x, i) => (
                        <button key={x.id} type="button" role="radio" aria-checked={nominee === x.id} className={nominee === x.id ? "rp-on" : ""} data-focus={i === 0 ? true : undefined} onClick={() => { setNominee(x.id); setErr(null); }}>
                          <Avatar p={x} /><span><b>{x.name}</b><small>{x.role}</small></span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rp-field">
                    <label htmlFor="rrp-reason">Why?</label>
                    <textarea id="rrp-reason" rows={2} value={reason} onChange={(e) => { setReason(e.target.value); setErr(null); }} placeholder="Write a reason, or tap one below" />
                    <div className="rp-sugg">{REASONS.map((r) => <button type="button" key={r} onClick={() => { setReason(r); setErr(null); }}>{r}</button>)}</div>
                  </div>
                  {err && <p className="rp-err" role="alert">{err}</p>}
                  <div className="rp-modal-foot">
                    <button type="button" className="rp-btn" onClick={() => {
                      if (!nominee) return setErr("Pick someone to nominate.");
                      if (reason.trim().length < 5) return setErr("Add a short reason.");
                      go(4, "Nomination sent to the CHRO.");
                    }}>Submit nomination</button>
                  </div>
                </div>
              )}

              {/* 4: approve */}
              {step === 4 && (
                <div className="rp-apr">
                  <div className="rp-apr-list">
                    <div className="rp-apr-item rp-on"><Avatar p={p} /><span><b>{p.name}</b><small>{b.name} · by Priya</small></span><em>New</em></div>
                    <div className="rp-apr-item"><span className="rp-dot" /><span><b>Team of the Month</b><small>Product Development · 12 Mar</small></span></div>
                    <div className="rp-apr-item"><span className="rp-dot" /><span><b>Team of the Quarter</b><small>Overall · 29 Mar</small></span></div>
                  </div>
                  <div className="rp-apr-detail">
                    <div className="rp-nom-head"><Avatar p={p} /><div><b>{p.name}</b><small>{p.role} · nominated for {b.name}</small></div></div>
                    <blockquote>“{reason}”<cite>Priya, Engineering Manager</cite></blockquote>
                    <div className="rp-budget">
                      <div className="rp-budget-top"><span>Engineering budget</span><span>₹{approved ? "41,000" : "36,000"} of ₹50,000</span></div>
                      <div className="rp-bar"><i style={{ width: approved ? "82%" : "72%" }} /><s style={{ left: "72%", width: approved ? "10%" : "10%" }} className={approved ? "rp-in" : "rp-ghost"} /></div>
                      <small>This award adds ₹5,000.</small>
                    </div>
                    <div className="rp-modal-foot">
                      <button type="button" className="rp-btn rp-ghost" onClick={() => say("In the real product this sends it back with a comment.")}>Reject</button>
                      <button type="button" className="rp-btn rp-ghost" onClick={() => say("Shortlisted. In the real product you'd pick a winner later.")}>Shortlist</button>
                      <button type="button" className="rp-btn" data-focus onClick={() => { setApproved(true); setTimeout(() => go(5, `${p.name.split(" ")[0]} has been recognised.`), 700); }}>Approve</button>
                    </div>
                  </div>
                </div>
              )}

              {/* 5: everyone sees it */}
              {step === 5 && (
                <div className="rp-home">
                  <div className="rp-feed">
                    <div className="rp-feed-title">Latest RNR activity</div>
                    <div className="rp-post rp-pop">
                      <div className="post-medal"><Medal c={b.c} big /></div>
                      <div>
                        <p><b>{p.name}</b> received <b>{b.name}</b></p>
                        <p className="rp-q">“{reason}”</p>
                        <div className="rp-react">
                          <button type="button" data-focus aria-pressed={clapped} className={clapped ? "rp-on" : ""} onClick={() => { if (!clapped) { setClapped(true); setClaps((c) => c + 1); } }}>👏 {claps}</button>
                          <span>❤️ 12</span><span>🎉 9</span>
                        </div>
                      </div>
                    </div>
                    <div className="rp-post rp-dim"><div className="post-medal"><Medal c="#2fa36b" /></div><div><p><b>Victor Simon</b> gave <b>Helping Hand</b> to Jasmin Raina</p></div></div>
                  </div>
                  <div className="rp-lb">
                    <div className="rp-feed-title">Leaderboard</div>
                    {[{ n: "Sameera Sait", pts: 1290 }, { n: p.name, pts: 1265, me: true }, { n: "Bania Bansal", pts: 1140 }, { n: "Kruti Ashwin", pts: 1053 }].map((r, i) => (
                      <div key={r.n} className={`rp-lb-row${r.me ? " rp-me" : ""}`}><span className="rp-rk">{i + 1}</span><span>{r.n}</span><b>{r.pts}</b>{r.me && <em>+50</em>}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          {toast && <div className="rrp-toast" role="status">{toast}</div>}
        </div>

        <aside className="rrp-note">
          <div className="rp-k">Design note</div>
          <b>{NOTES[step].title}</b>
          <p>{NOTES[step].body}</p>
          {step === 0 && <p className="rp-hint">Start by clicking the empty slot on <b>Wednesday</b>.</p>}
          {step === 5 && (
            <div className="rp-done">
              <p>That&apos;s the core loop, end to end. The real product adds groups, budgets, tenure awards and more, all in the screens below.</p>
              <button type="button" className="rp-btn rp-ghost" onClick={restart}>Replay from the start</button>
            </div>
          )}
        </aside>
      </div>
      <p className="sr-only" aria-live="polite" ref={live} />
      <p className="rrp-small">A simplified, clickable recreation of the core flow with placeholder data. Best on a laptop.</p>
    </div>
  );
}

function Medal({ c, big }: { c: string; big?: boolean }) {
  const s = big ? 44 : 30;
  return (
    <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M13 2h6l-3 12h-6zM21 2h6l3 12h-6z" fill={c} opacity=".55" />
      <circle cx="20" cy="25" r="12" fill={c} />
      <circle cx="20" cy="25" r="8" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".8" />
      <path d="M20 20l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff" />
    </svg>
  );
}

function Avatar({ p }: { p: { ini: string; c: string } }) {
  return <span className="rp-av" style={{ background: p.c }} aria-hidden="true">{p.ini}</span>;
}
