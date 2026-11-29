import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  X,
  Check,
  Maximize2,
  Image as ImageGlyph,
  Mail,
  FileText,
  type LucideIcon,
} from "lucide-react";

// Line icons that replace text glyphs like ↗ ← → ✓.
// Text arrows can render as colour emoji on iPhone and Android, so every
// arrow on the site is an SVG instead. They size to the surrounding text (1em)
// and take its colour, so existing font-size and colour rules keep working.
function lineIcon(Icon: LucideIcon) {
  function InlineIcon({ className }: { className?: string }) {
    return (
      <Icon
        size="1em"
        strokeWidth={1.75}
        aria-hidden
        focusable="false"
        className={className ? `icon ${className}` : "icon"}
      />
    );
  }
  return InlineIcon;
}

export const ArrowUpRightIcon = lineIcon(ArrowUpRight);
export const ArrowLeftIcon    = lineIcon(ArrowLeft);
export const ArrowRightIcon   = lineIcon(ArrowRight);
export const ArrowDownIcon    = lineIcon(ArrowDown);
export const CloseIcon        = lineIcon(X);
export const CheckIcon        = lineIcon(Check);
export const CrossIcon        = lineIcon(X);
export const ExpandIcon       = lineIcon(Maximize2);
export const ImageIcon        = lineIcon(ImageGlyph);
export const MailIcon         = lineIcon(Mail);
export const FileTextIcon     = lineIcon(FileText);

// lucide-react 1.x has no brand icons, so LinkedIn is drawn here with the same
// 24px grid, 1em size and stroke weight as the other line icons.
export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={className ? `icon ${className}` : "icon"}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
