"use server";

import { passwordMatches, grantAccess } from "@/lib/vault";

export type UnlockState = { ok: boolean; error?: string };

export async function unlock(_: UnlockState, form: FormData): Promise<UnlockState> {
  const pw = String(form.get("password") ?? "");
  if (!passwordMatches(pw)) {
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return { ok: false, error: "That's not it. Check the password in my email or application." };
  }
  await grantAccess();
  return { ok: true };
}
