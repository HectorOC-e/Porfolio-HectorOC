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
          fontSize: "clamp(30px,4.5vw,46px)",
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
    padding: "60px clamp(20px,6vw,80px)",
  };
}
