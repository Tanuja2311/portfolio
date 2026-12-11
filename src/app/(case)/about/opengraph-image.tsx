import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "About Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "About", title: "Figma to production.", em: "No handoff gap.", line: "Senior product designer and builder. Two master's degrees, Philadelphia to India." });
}
