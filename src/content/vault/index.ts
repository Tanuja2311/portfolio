import type { ComponentType } from "react";
import RewardsFull from "./rewards-and-recognition";

// Password-protected flagship case studies, keyed by slug (/work/<slug>/full).
// Real screens go in /private/vault/<slug>/ and are shown with <VaultImage />.
export const FULL_CASES: Record<string, { title: string; Body: ComponentType }> = {
  "rewards-and-recognition": { title: "Rewards & Recognition", Body: RewardsFull },
};
