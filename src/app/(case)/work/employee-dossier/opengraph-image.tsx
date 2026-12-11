import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Employee Dossier case study by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Case study \u00b7 ZingHR \u00b7 Enterprise HR", title: "Four sections,", em: "or twenty.", line: "Redesigned ZingHR's employee record into a single, scannable page." });
}
