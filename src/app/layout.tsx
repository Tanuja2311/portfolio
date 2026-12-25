// WCAG 2.1 AA compliance applied 2026-05-25
import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans, Instrument_Serif, Archivo, Caveat, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import "./globals.css";
import { SmoothAnchors } from "@/components/smooth-anchors";
import { DirectMessage } from "@/components/dm/direct-message";

const dmSerif = DM_Serif_Display({
  weight:   "400",
  subsets:  ["latin"],
  variable: "--font-serif",
  display:  "swap",
});

const dmSans = DM_Sans({
  weight:   ["400", "500", "700"],
  subsets:  ["latin"],
  variable: "--font-sans",
  display:  "swap",
});

const instrumentSerif = Instrument_Serif({
  weight:   "400",
  subsets:  ["latin"],
  variable: "--font-instrument",
  display:  "swap",
});

// 2027 design fonts
const archivo = Archivo({
  weight:   ["500", "800"],
  subsets:  ["latin"],
  variable: "--font-archivo",
  display:  "swap",
});

const caveat = Caveat({
  weight:   ["500", "700"],
  subsets:  ["latin"],
  variable: "--font-hand",
  display:  "swap",
});

const jetbrains = JetBrains_Mono({
  weight:   ["500", "700"],
  subsets:  ["latin"],
  variable: "--font-mono",
  display:  "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tanujabodas.com"),
  icons: {
    icon: "/icon.svg",
  },
  title: {
    template: "%s | Tanuja Bodas",
    default:  "Tanuja Bodas | Senior Product Designer & Builder",
  },
  description:
    "Tanuja Bodas is a senior product designer and builder who designs enterprise B2B platforms, design systems, and complex workflows, and builds and ships her own products in code. Open to work and available to join immediately.",
  applicationName: "Tanuja Bodas",
  authors: [{ name: "Tanuja Bodas", url: "https://www.tanujabodas.com" }],
  creator: "Tanuja Bodas",
  keywords: [
    "Tanuja Bodas",
    "Senior Product Designer",
    "Product Designer and Builder",
    "Design Engineer",
    "Designer who codes",
    "Design to code",
    "Design systems",
    "Enterprise B2B UX",
    "React",
    "Next.js",
    "TypeScript",
    "AI-assisted development",
    "Product designer open to work",
    "Senior product designer available immediately",
  ],
  openGraph: {
    siteName: "Tanuja Bodas",
    type:     "website",
    locale:   "en_US",
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Tanuja Bodas | Senior Product Designer & Builder",
    description:
      "Tanuja Bodas is a senior product designer and builder who designs enterprise B2B platforms, design systems, and complex workflows, and builds and ships her own products in code. Open to work and available to join immediately.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      // Next.js 16: lets in-page links scroll smoothly while page changes still open at the top instantly.
      data-scroll-behavior="smooth"
      className={`${dmSerif.variable} ${dmSans.variable} ${instrumentSerif.variable} ${archivo.variable} ${caveat.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }} suppressHydrationWarning={true}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SmoothAnchors />
        <DirectMessage />
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
