import type { Metadata } from "next";
import { Home2027 } from "@/components/home-2027/home-2027";
import { QUESTIONS } from "@/lib/side-quests";

export const metadata: Metadata = {
  title: { absolute: "Tanuja Bodas | Senior Product Designer & Builder" },
  description:
    "Tanuja Bodas is a senior product designer and builder who designs enterprise B2B platforms, design systems, and complex workflows, and builds and ships her own products in code. Open to work and available to join immediately.",
  alternates: { canonical: "/" },
  openGraph: {
    type:        "website",
    url:         "/",
    title:       "Tanuja Bodas | Senior Product Designer & Builder",
    description: "Tanuja Bodas is a senior product designer and builder who designs enterprise B2B platforms, design systems, and complex workflows, and builds and ships her own products in code. Open to work and available to join immediately.",
  },
  twitter: {
    card: "summary_large_image",
    title:       "Tanuja Bodas | Senior Product Designer & Builder",
    description: "Senior product designer and builder. I design enterprise B2B products and design systems, and I build and ship my own products in code. Open to work, can join immediately.",
  },
};

const SITE = "https://www.tanujabodas.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "Tanuja Bodas",
    "jobTitle": ["Senior Product Designer", "Builder"],
    "description": "Tanuja Bodas is a senior product designer and builder. She designs enterprise B2B products and design systems, and builds and ships her own products in React, TypeScript, and Next.js. She is open to work and available to join immediately, for senior or founding product designer roles anywhere in the world, remote or with relocation.",
    "hasOccupation": [
      { "@type": "Occupation", "name": "Senior Product Designer" },
      { "@type": "Occupation", "name": "Builder (design engineer)" },
    ],
    "knowsAbout": [
      "Product design",
      "Design systems",
      "Enterprise B2B UX",
      "Design to code",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Figma",
      "AI-assisted development with Claude Code and Cursor",
    ],
    "url": SITE,
    "sameAs": ["https://www.linkedin.com/in/tanujabodas23/"],
    "hasPart": [
      {
        "@type": "CreativeWork",
        "name": "MyRCloud",
        "url": `${SITE}/work/myrcloud`,
        "description": "Designing a recruitment marketplace from scratch, replacing a Google Sheets operation with a multi-sided platform serving 100+ clients and 600+ recruiting partners.",
      },
      {
        "@type": "CreativeWork",
        "name": "Rewards & Recognition",
        "url": `${SITE}/work/rewards-and-recognition`,
        "description": "Building a scalable award management system for enterprise HR teams.",
      },
      {
        "@type": "CreativeWork",
        "name": "Employee Dossier",
        "url": `${SITE}/work/employee-dossier`,
        "description": "Redesigning ZingHR's centralized employee record into a single, scannable page.",
      },
      {
        "@type": "CreativeWork",
        "name": "UrbanPark",
        "url": `${SITE}/work/urbanpark`,
        "description": "A 0 to 1 C2C driveway rental marketplace designed around what homeowners actually fear.",
      },
      {
        "@type": "CreativeWork",
        "name": "The Wren Gala",
        "url": `${SITE}/built-with-ai/wren-gala`,
        "description": "A luxury charity gala website for a historic London church, designed and shipped in under two weeks using AI-assisted development.",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The card shows two questions; the rest are on the page. */}
      <Home2027 moreQuestions={Math.max(0, QUESTIONS.length - 2)} />
    </>
  );
}
