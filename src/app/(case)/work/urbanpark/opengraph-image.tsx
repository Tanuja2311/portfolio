import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "UrbanPark case study by Tanuja Bodas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Case study \u00b7 UrbanPark \u00b7 MS thesis", title: "Not afraid of empty driveways.", em: "Afraid of who fills them.", line: "A driveway rental platform designed homeowner first, with a design system built before the first screen." });
}
