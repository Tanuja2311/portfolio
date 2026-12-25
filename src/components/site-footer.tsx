"use client";

import { CoffeeRing } from "@/components/coffee-ring";
import { track } from "@/lib/analytics";
import { Availability } from "@/components/availability";

export const CALENDLY = "https://calendly.com/tanuja375/30min";

/**
 * The one footer for every 2027 page. Each shell styles it through its own
 * class (.h27 .foot, .cs27 .foot, .qs27 > .qfoot), so the content stays identical.
 */
export function SiteFooter({ where, className = "foot", spillClass = "spill", ringId }: {
  where: "home" | "case" | "quests";
  className?: string;
  spillClass?: string;
  ringId: string;
}) {
  return (
    <footer className={className} id="contact">
      <p className="big">let&apos;s build something <em>worth shipping.</em></p>
      <ul>
        <li><a href="mailto:tanuja375@gmail.com" onClick={() => track("book_call", { location: `${where}_footer_email` })}>tanuja375@gmail.com</a></li>
        <li><a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call", { location: `${where}_footer` })}>Book a 30 minute call ↗</a></li>
        <li><a href="https://www.linkedin.com/in/tanujabodas23/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li><a href="https://github.com/Tanuja2311" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
      </ul>
      <Availability className="foot-avail" detail />
      <small>Designed and built by Tanuja Bodas.</small>
      <CoffeeRing id={ringId} className={spillClass} />
    </footer>
  );
}
