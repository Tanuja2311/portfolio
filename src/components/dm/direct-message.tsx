"use client";

// "hiring? collab? yapping?" A floating button that opens a small message panel.
// It appears once the visitor is past the first screen (and, on the homepage, once
// "Skip to work" has gone), so it never sits on top of the hero.

import { useActionState, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { sendDm, type DmState } from "./actions";
import { track } from "@/lib/analytics";
import "./dm.css";

export function DirectMessage() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(0);
  const [state, action, pending] = useActionState<DmState, FormData>(sendDm, { sent: false });
  const panel = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const check = () => {
      const skip = document.querySelector<HTMLElement>(".h27 .skip");
      const skipShowing = !!skip && getComputedStyle(skip).opacity !== "0";
      setShow(scrollY > innerHeight * 0.8 && !skipShowing);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    const id = setInterval(check, 800); // the homepage fades "Skip to work" on its own clock
    return () => { removeEventListener("scroll", check); clearInterval(id); };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); launcher.current?.focus(); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => { if (state.sent) track("dm_send", { page: path }); }, [state.sent, path]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) { setOpened(Date.now()); track("dm_open", { page: path }); }
  };

  return (
    <div className={`dm${show || open ? " show" : ""}`}>
      {open && (
        <div className="dm-panel" ref={panel} role="dialog" aria-label="Drop a message" aria-modal="false">
          <button type="button" className="dm-x" onClick={() => { setOpen(false); launcher.current?.focus(); }} aria-label="Close">×</button>
          {state.sent ? (
            <div className="dm-done" role="status">
              <p className="dm-h">Got it.</p>
              <p>Your message is in my inbox. I&apos;ll get back to you by email{" "}or text soon.</p>
            </div>
          ) : (
            <form action={action}>
              <p className="dm-h">hiring? collab? yapping?<br /><em>drop a message.</em></p>
              <label className="dm-sr" htmlFor="dm-msg">Your message</label>
              <textarea id="dm-msg" name="message" rows={4} required maxLength={3000} placeholder="Hey Tanuja…" aria-invalid={state.field === "message"} />
              <div className="dm-row">
                <label className="dm-sr" htmlFor="dm-name">Your name</label>
                <input id="dm-name" name="name" autoComplete="name" placeholder="Name" />
                <label className="dm-sr" htmlFor="dm-email">Your email</label>
                <input id="dm-email" name="email" type="email" autoComplete="email" required placeholder="Email (so I can reply)" aria-invalid={state.field === "email"} />
              </div>
              <label className="dm-sr" htmlFor="dm-phone">Phone, optional</label>
              <input id="dm-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Phone, if you'd rather I text (optional)" aria-invalid={state.field === "phone"} />
              <input type="hidden" name="t" value={opened} />
              <input type="hidden" name="page" value={path} />
              <div className="dm-hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              {state.error && <p className="dm-err" role="alert">{state.error}</p>}
              <button type="submit" className="dm-send" disabled={pending}>{pending ? "Sending…" : "Send ↗"}</button>
            </form>
          )}
        </div>
      )}
      <button ref={launcher} type="button" className="dm-launch" onClick={toggle} aria-expanded={open} aria-label={open ? "Close the message box" : "Drop me a message"}>
        {open ? <span aria-hidden="true">×</span> : (
          <>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
            <span className="dm-lab">drop a message</span>
          </>
        )}
      </button>
    </div>
  );
}
