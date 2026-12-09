"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { unlock, type UnlockState } from "./actions";
import { track } from "@/lib/analytics";

export function UnlockForm({ project }: { project: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlock, { ok: false });

  useEffect(() => {
    if (state.ok) {
      track("vault_unlock", { project });
      router.refresh();
    }
  }, [state.ok, project, router]);

  return (
    <form action={action} className="vform">
      <label htmlFor="vpw">Password</label>
      <div className="vrow">
        <input id="vpw" name="password" type="password" autoComplete="off" required aria-invalid={!!state.error} aria-describedby={state.error ? "verr" : undefined} />
        <button type="submit" disabled={pending}>{pending ? "Checking…" : "Open it"}</button>
      </div>
      {state.error && <p id="verr" className="verr" role="alert">{state.error}</p>}
    </form>
  );
}
