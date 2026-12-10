"use client";

// The Wren Gala: the payment platform path, step by step.
// Evaluate, adopt, hit a constraint, switch. Content from the case study.

import { useState } from "react";

const STEPS = [
  { name: "Rayze", verdict: "Ruled out", why: "The platform doesn't support event ticketing. The scope simply didn't fit." },
  { name: "Givebutter", verdict: "Worked, but off-brand", why: "Integrated and approved, but its UI isn't fully customisable. Guests scrolling through burgundy and serif type would land on a form that looked like a different product." },
  { name: "ACH + Airtable", verdict: "Too much risk", why: "Full visual control, but transfers arrived with no guest details. Capturing them in Airtable made me responsible for securing 300 people's personal data." },
  { name: "Stripe", verdict: "Shipped", why: "Captures each buyer's name, phone and email and holds that data itself. A checkout styled to match the site. It sold 300 tickets." },
];

export function PaymentPath() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div className="paypath">
      <div className="pp-steps" role="group" aria-label="Payment platforms, in the order tried">
        {STEPS.map((x, k) => (
          <button key={x.name} type="button" aria-pressed={i === k} className={k < i ? "past" : k === STEPS.length - 1 ? "final" : undefined} onClick={() => setI(k)}>
            <span className="n">0{k + 1}</span>{x.name}
          </button>
        ))}
      </div>
      <div className="pp-body" aria-live="polite">
        <div className={`pp-verdict${i === STEPS.length - 1 ? " ok" : ""}`}>{s.verdict}</div>
        <p>{s.why}</p>
        {i < STEPS.length - 1 && <button type="button" className="pp-next" onClick={() => setI(i + 1)}>Next: {STEPS[i + 1].name} →</button>}
      </div>
    </div>
  );
}
