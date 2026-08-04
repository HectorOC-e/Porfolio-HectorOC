import Reveal from "./Reveal";

/** Shared section heading (eyebrow number + title), ported from Portfolio.dc.html. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accent = "#22d3ee",
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <Reveal style={{ marginBottom: 44 }}>
      <div
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: 13,
          color: accent,
          letterSpacing: "1px",
        }}
      >
        {index} / {eyebrow}
      </div>
      <h2
        style={{
          margin: "10px 0 0",
          fontSize: "clamp(26px,6vw,46px)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "var(--heading)",
        }}
      >
        {title}
      </h2>
    </Reveal>
  );
}

export function sectionStyle(maxWidth = 1180): React.CSSProperties {
  return {
    position: "relative",
    zIndex: 10,
    maxWidth,
    margin: "0 auto",
    padding: "60px clamp(16px,6vw,80px)",
  };
}

/**
 * Card grid used by Services / Stack / Projects.
 *
 * Explicit breakpoints rather than `repeat(auto-fit,minmax(Npx,1fr))`: with
 * auto-fit the track never drops below its own minimum, so on a 360px phone a
 * 320px minimum overflows the viewport and scrolls the whole page sideways.
 */
export const CARD_GRID = "grid grid-cols-1 min-[700px]:grid-cols-2 min-[1060px]:grid-cols-3";

/** Denser variant for the stack groups, which hold short chip lists. */
export const CHIP_GRID =
  "grid grid-cols-1 min-[560px]:grid-cols-2 min-[900px]:grid-cols-3 min-[1120px]:grid-cols-4";
