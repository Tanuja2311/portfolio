import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Rewards & Recognition case study by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Case study \u00b7 ZingHR \u00b7 Enterprise HR", title: "From diary", em: "to dashboard.", line: "Turned 13 years of one admin's diary into a system anyone can run." });
}
