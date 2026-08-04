import Reveal from "./Reveal";
import { SectionHeading, sectionStyle, CHIP_GRID } from "./Section";
import type { StackGroup } from "@/lib/supabase/queries";

export default function Stack({ groups }: { groups: StackGroup[] }) {
  if (groups.length === 0) return null;

  return (
    <section id="stack" style={sectionStyle()}>
      <SectionHeading index="02" eyebrow="STACK" title="Herramientas del oficio" />
      <div className={CHIP_GRID} style={{ gap: 20 }}>
        {groups.map((group) => (
          <Reveal
            key={group.name}
            style={{
              padding: "clamp(18px,5vw,24px)",
              borderRadius: 18,
              background: "var(--panel)",
              border: "1px solid var(--brd)",
              boxShadow: "var(--card-shadow)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  background: group.color,
                  boxShadow: `0 0 12px ${group.color}`,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--heading)",
                  letterSpacing: "0.3px",
                }}
              >
                {group.name}
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
              {group.items.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 12.5,
                    color: "var(--mono-strong)",
                    padding: "6px 11px",
                    borderRadius: 8,
                    background: "var(--chip)",
                    border: "1px solid var(--brd)",
                  }}
                >
                  {tech.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tech.logo}
                      alt=""
                      width={14}
                      height={14}
                      loading="lazy"
                      decoding="async"
                      style={{ width: 14, height: 14, flex: "none", objectFit: "contain" }}
                    />
                  ) : null}
                  {tech.name}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
