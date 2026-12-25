import { AVAILABLE, AVAIL_SHORT, AVAIL_DETAIL } from "@/lib/availability";
import "./availability.css";

/** "Open to work" pill. `detail` adds the role line underneath (used in the footer). */
export function Availability({ className = "", detail = false, href }: { className?: string; detail?: boolean; href?: string }) {
  if (!AVAILABLE) return null;
  const pill = <><span className="av-dot" aria-hidden="true" />{AVAIL_SHORT}</>;
  return (
    <div className={`avail ${className}`}>
      {href ? <a className="av-pill" href={href}>{pill}</a> : <span className="av-pill">{pill}</span>}
      {detail && <p className="av-detail">{AVAIL_DETAIL}</p>}
    </div>
  );
}
