import Reveal from "./Reveal";
import { SectionHeading, sectionStyle } from "./Section";
import type { Project } from "@/lib/supabase/queries";

const DEFAULT_BG = "linear-gradient(135deg,#22d3ee22,#8b5cf622)";

function statusStyle(estado: string) {
  const e = estado.toLowerCase();
  if (e.includes("producción") || e.includes("produccion") || e.includes("activo")) {
    return { ink: "#4ade80", bg: "rgba(74,222,128,0.12)", glow: "rgba(74,222,128,0.25)" };
  }
  if (e.includes("desarrollo")) {
    return { ink: "#f59e0b", bg: "rgba(245,158,11,0.12)", glow: "rgba(245,158,11,0.25)" };
  }
  return { ink: "#22d3ee", bg: "rgba(34,211,238,0.12)", glow: "rgba(34,211,238,0.25)" };
}

export default function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section id="work" style={sectionStyle()}>
      <SectionHeading index="04" eyebrow="PROYECTOS" title="Trabajo seleccionado" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 24 }}>
        {projects.map((p) => {
          const st = statusStyle(p.estado);
          const glyph = p.glyph || p.titulo.charAt(0).toUpperCase();
          const href = p.demo_url || p.repo_url || undefined;
          const Card = (
            <>
              <div style={{ position: "relative", height: 172, background: p.bg || DEFAULT_BG, overflow: "hidden" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: 0.35,
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                  }}
                />
                {p.imagen_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imagen_url} alt={p.titulo} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: 44,
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.9)",
                      textShadow: "0 0 20px rgba(0,0,0,0.4)",
                    }}
                  >
                    {glyph}
                  </div>
                )}
                <span
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 11px",
                    borderRadius: 100,
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 11,
                    fontWeight: 600,
                    color: st.ink,
                    background: st.bg,
                    boxShadow: `0 0 14px ${st.glow}`,
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.ink }} />
                  {p.estado}
                </span>
              </div>
              <div style={{ padding: "22px 24px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "var(--heading)" }}>{p.titulo}</h3>
                <p style={{ margin: "11px 0 18px", fontSize: 14.5, lineHeight: 1.6, color: "var(--dim)", flex: 1 }}>
                  {p.descripcion_corta}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {p.tech_tags.map((t, i) => (
                    <span
                      key={i}
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 11.5,
                        color: "#22d3ee",
                        padding: "4px 10px",
                        borderRadius: 7,
                        background: "rgba(34,211,238,0.08)",
                        border: "1px solid rgba(34,211,238,0.2)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </>
          );

          const cardStyle: React.CSSProperties = {
            display: "flex",
            flexDirection: "column",
            borderRadius: 20,
            overflow: "hidden",
            background: "var(--panel)",
            border: "1px solid var(--brd)",
            boxShadow: "var(--card-shadow)",
            backdropFilter: "blur(12px)",
            textDecoration: "none",
            color: "inherit",
          };

          return (
            <Reveal key={p.id}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" style={cardStyle}>
                  {Card}
                </a>
              ) : (
                <div style={cardStyle}>{Card}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
