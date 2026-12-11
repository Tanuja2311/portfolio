import { ImageResponse } from "next/og";

// Share cards (Open Graph and X) in the 2027 style: ivory and cobalt, a bold display
// line with an italic serif accent, like the page headlines. Side Quests uses a dark tone.
// Fonts come from Google Fonts at build or request time; if a fetch fails, that text
// falls back to the bundled font instead of failing the image.

export const OG_SIZE = { width: 1200, height: 630 };

async function loadFont(spec: string, text: string) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${spec}&text=${encodeURIComponent(text)}`).then((r) => r.text());
    const m = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/);
    if (!m) return null;
    const res = await fetch(m[1]);
    return res.ok ? res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

type Card = { eyebrow: string; title: string; em: string; line: string; tone?: "light" | "dark" };

export async function ogCard({ eyebrow, title, em, line, tone = "light" }: Card) {
  const dark = tone === "dark";
  const c = dark
    ? { bg: "#0b0b0c", ink: "#ececec", muted: "#9a9a9a", accent: "#ff5a5f", rule: "#26272a" }
    : { bg: "#f2eee6", ink: "#151515", muted: "#5c574f", accent: "#2a48d4", rule: "#d3ccbf" };
  const footer = "TANUJABODAS.COM";
  const size = Math.max(title.length, em.length) > 26 ? 66 : 84;

  const [display, serif, sans, mono] = await Promise.all([
    loadFont("Archivo:wght@800", title + "TB"),
    loadFont("Instrument+Serif:ital@1", em),
    loadFont("DM+Sans:wght@500", line),
    loadFont("JetBrains+Mono:wght@500", eyebrow.toUpperCase() + footer),
  ]);

  const fonts = [
    ...(display ? [{ name: "Archivo", data: display, weight: 800 as const, style: "normal" as const }] : []),
    ...(serif ? [{ name: "Instrument Serif", data: serif, weight: 400 as const, style: "italic" as const }] : []),
    ...(sans ? [{ name: "DM Sans", data: sans, weight: 500 as const, style: "normal" as const }] : []),
    ...(mono ? [{ name: "JetBrains Mono", data: mono, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: c.bg, padding: "64px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontFamily: display ? "Archivo" : "sans-serif", fontSize: 34, letterSpacing: "-1px" }}>
            <span style={{ color: c.ink }}>T</span>
            <span style={{ color: c.accent }}>B</span>
          </div>
          <div style={{ display: "flex", fontFamily: mono ? "JetBrains Mono" : "monospace", fontSize: 16, letterSpacing: "3px", color: c.muted }}>{footer}</div>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        <div style={{ display: "flex", fontFamily: mono ? "JetBrains Mono" : "monospace", fontSize: 18, letterSpacing: "3px", color: c.muted, textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ display: "flex", marginTop: 22, fontFamily: display ? "Archivo" : "sans-serif", fontSize: size, lineHeight: 1, letterSpacing: "-3px", color: c.ink }}>{title}</div>
        <div style={{ display: "flex", marginTop: 6, fontFamily: serif ? "Instrument Serif" : "serif", fontStyle: "italic", fontSize: size * 1.08, lineHeight: 1.05, color: c.accent }}>{em}</div>
        <div style={{ display: "flex", marginTop: 30, maxWidth: 900, fontFamily: sans ? "DM Sans" : "sans-serif", fontSize: 26, lineHeight: 1.35, color: c.muted }}>{line}</div>

        <div style={{ display: "flex", width: "100%", height: 1, backgroundColor: c.rule, marginTop: 44 }} />
      </div>
    ),
    // Pass fonts only if some loaded: an empty list switches off the bundled fallback and the image fails.
    fonts.length ? { ...OG_SIZE, fonts } : OG_SIZE,
  );
}
