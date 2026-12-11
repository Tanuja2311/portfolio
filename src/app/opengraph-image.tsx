import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Tanuja Bodas, Senior Product Designer & Builder";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Senior product designer & builder", title: "I design products.", em: "I also build them.", line: "Enterprise HR, marketplaces and design systems. Designed in Figma, shipped in code." });
}
