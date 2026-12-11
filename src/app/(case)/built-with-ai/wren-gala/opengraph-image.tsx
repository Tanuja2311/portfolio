import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "The Wren Gala case study by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Case study \u00b7 Designed and built", title: "An invitation,", em: "not a brochure.", line: "A charity gala website, designed and shipped in under two weeks. 300 tickets sold." });
}
