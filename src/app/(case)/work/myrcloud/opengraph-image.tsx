import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "MyRCloud case study by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Case study \u00b7 Recruitment marketplace", title: "Six roles.", em: "One spreadsheet.", line: "A recruitment marketplace replacing Google Sheets for 600+ partners." });
}
