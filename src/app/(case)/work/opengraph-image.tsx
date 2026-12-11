import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Selected work by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Selected work", title: "Five problems,", em: "five systems.", line: "Enterprise HR, a recruitment marketplace, a two-sided rental platform and a site shipped in two weeks." });
}
