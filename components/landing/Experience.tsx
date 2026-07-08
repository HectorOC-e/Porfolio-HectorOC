import Reveal from "./Reveal";
import { SectionHeading, sectionStyle } from "./Section";
import type { Experience as ExperienceRow } from "@/lib/supabase/queries";

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function fmt(date: string | null): string | null {
  if (!date) return null;
  const d = new Date(date + "T00:00:00");
  if (isNaN(d.getTime())) return date;
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function period(job: ExperienceRow): string {
  const start = fmt(job.fecha_inicio) ?? "";
  const end = job.fecha_fin ? fmt(job.fecha_fin) ?? "Presente" : "Presente";
  return start ? `${start} — ${end}` : end;
}

export default function Experience({ jobs }: { jobs: ExperienceRow[] }) {
  if (jobs.length === 0) return null;

  return (
    <section id="exp" style={sectionStyle()}>
      <SectionHeading index="03" eyebrow="EXPERIENCIA" title="Trayectoria" accent="#a855f7" />
      <div style={{ position: "relative", paddingLeft: 34 }}>
        <div
          style={{
            position: "absolute",
            left: 7,
            top: 6,
            bottom: 6,
            width: 2,
            background: "linear-gradient(180deg,#22d3ee,#a855f7,transparent)",
          }}
        />
        {jobs.map((job) => {
          const dot = job.dot_color || "#22d3ee";
          return (
            <Reveal key={job.id} style={{ position: "relative", marginBottom: 34 }}>
              <div
                style={{
                  position: "absolute",
                  left: -34,
                  top: 6,
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "var(--bg)",
                  border: `2px solid ${dot}`,
                  boxShadow: `0 0 14px ${dot}`,
                  animation: "dotBeat 2.6s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 18,
                  background: "var(--panel)",
                  border: "1px solid var(--brd)",
                  boxShadow: "var(--card-shadow)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: "var(--heading)" }}>{job.rol}</h3>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12.5, color: "var(--mono)" }}>
                    {period(job)}
                  </span>
                </div>
                <div style={{ marginTop: 4, fontFamily: "var(--font-mono), monospace", fontSize: 13.5, color: dot }}>
                  {job.empresa}
                  {job.ubicacion ? <span style={{ color: "var(--mono)" }}> · {job.ubicacion}</span> : null}
                </div>
                {job.bullets.length > 0 && (
                  <ul style={{ margin: "14px 0 0", paddingLeft: 18, color: "var(--dim)", fontSize: 15, lineHeight: 1.65 }}>
                    {job.bullets.map((b, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{b}</li>
                    ))}
                  </ul>
                )}
                {job.tech_tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 14 }}>
                    {job.tech_tags.map((t, i) => (
                      <span
                        key={i}
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: 11.5,
                          color: "var(--mono-strong)",
                          padding: "4px 10px",
                          borderRadius: 7,
                          background: "var(--chip)",
                          border: "1px solid var(--brd)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
