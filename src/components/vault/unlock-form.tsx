"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { unlock, requestAccess, type UnlockState, type RequestState } from "./actions";
import { track } from "@/lib/analytics";

export function UnlockForm({ project, slug }: { project: string; slug: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"email" | "password">("email");
  const [pState, pAction, pPending] = useActionState<UnlockState, FormData>(unlock, { ok: false });
  const [eState, eAction, ePending] = useActionState<RequestState, FormData>(requestAccess, { sent: false });

  useEffect(() => {
    if (pState.ok) {
      track("vault_unlock", { project, method: "password" });
      router.refresh();
    }
  }, [pState.ok, project, router]);
  useEffect(() => {
    if (eState.sent) track("vault_request", { project });
  }, [eState.sent, project]);

  if (mode === "email" && eState.sent) {
    return (
      <div className="vsent" role="status">
        <b>Check your inbox.</b> Your personal link is on its way{eState.email ? <> to {eState.email}</> : null}. It works for 30 days.
        <button type="button" className="vswitch" onClick={() => setMode("password")}>I have a password instead</button>
      </div>
    );
  }

  return mode === "email" ? (
    <form action={eAction} className="vform">
      <label htmlFor="vem">Your email</label>
      <div className="vrow">
        <input id="vem" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" required aria-invalid={!!eState.error} aria-describedby={eState.error ? "verr" : "vhint"} />
        <button type="submit" disabled={ePending}>{ePending ? "Sending…" : "Send me the link"}</button>
      </div>
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="project" value={project} />
      <div className="vhp" aria-hidden="true"><label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      {eState.error ? <p id="verr" className="verr" role="alert">{eState.error}</p> : <p id="vhint" className="vhint">You&apos;ll get a personal link, instantly. No newsletter, ever.</p>}
      <button type="button" className="vswitch" onClick={() => setMode("password")}>I have a password</button>
    </form>
  ) : (
    <form action={pAction} className="vform">
      <input type="hidden" name="project" value={project} />
      <label htmlFor="vpw">Password</label>
      <div className="vrow">
        <input id="vpw" name="password" type="password" autoComplete="off" required aria-invalid={!!pState.error} aria-describedby={pState.error ? "verr" : undefined} />
        <button type="submit" disabled={pPending}>{pPending ? "Checking…" : "Open it"}</button>
      </div>
      {pState.error && <p id="verr" className="verr" role="alert">{pState.error}</p>}
      <button type="button" className="vswitch" onClick={() => setMode("email")}>Get a link by email instead</button>
    </form>
  );
}
