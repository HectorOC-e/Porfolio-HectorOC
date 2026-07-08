import Reveal from "./Reveal";
import { SectionHeading, sectionStyle } from "./Section";
import type { Service } from "@/lib/supabase/queries";

const DEFAULTS: Pick<Service, "titulo" | "descripcion" | "color" | "tags">[] = [
  {
    titulo: "Desarrollo Full-Stack",
    descripcion:
      "Aplicaciones y plataformas de punta a punta: interfaces rápidas, APIs sólidas y todo lo que hay en medio.",
    color: "#22d3ee",
    tags: ["SPA / SSR", "Dashboards"],
  },
  {
    titulo: "Integración de IA",
    descripcion:
      "Asistentes, RAG y automatizaciones con LLMs. Llevo modelos como Claude a producción con precisión y baja latencia.",
    color: "#d97757",
    tags: ["RAG", "Agentes"],
  },
  {
    titulo: "Arquitectura & Cloud",
    descripcion:
      "Sistemas escalables y mantenibles: diseño de APIs, bases de datos, CI/CD e infraestructura en la nube.",
    color: "#a78bfa",
    tags: ["APIs", "CI/CD"],
  },
  {
    titulo: "Consultoría Enterprise",
    descripcion:
      "Migraciones e integraciones sobre S/4HANA y SAP BTP, conectando sistemas legacy con servicios cloud modernos.",
    color: "#f59e0b",
    tags: ["S/4HANA", "BTP"],
  },
];

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export default function Services({ services }: { services: Service[] }) {
  const items =
    services.length > 0
      ? services.map((s) => ({
          titulo: s.titulo,
          descripcion: s.descripcion,
          color: s.color || "#22d3ee",
          tags: s.tags,
        }))
      : DEFAULTS;

  return (
    <section id="services" style={sectionStyle()}>
      <SectionHeading index="01" eyebrow="SERVICIOS" title="Cómo puedo ayudarte" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(258px,1fr))", gap: 22 }}>
        {items.map((s, i) => {
          const color = s.color || "#22d3ee";
          return (
            <Reveal
              key={i}
              className="services-card"
              style={{
                display: "flex",
                flexDirection: "column",
                padding: 28,
                borderRadius: 20,
                background: "var(--panel)",
                border: "1px solid var(--brd)",
                boxShadow: "var(--card-shadow)",
                backdropFilter: "blur(12px)",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: hexToRgba(color, 0.1),
                  border: `1px solid ${hexToRgba(color, 0.28)}`,
                  color,
                  marginBottom: 20,
                  fontFamily: "var(--font-mono), monospace",
                  fontWeight: 700,
                }}
              >
                {s.titulo.charAt(0)}
              </span>
              <h3 style={{ margin: "0 0 10px", fontSize: 18, fontWeight: 700, color: "var(--heading)" }}>
                {s.titulo}
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: 14.5, lineHeight: 1.62, color: "var(--dim)", flex: 1 }}>
                {s.descripcion}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {s.tags.map((t, j) => (
                  <span
                    key={j}
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: 11,
                      color,
                      padding: "4px 9px",
                      borderRadius: 7,
                      background: hexToRgba(color, 0.08),
                      border: `1px solid ${hexToRgba(color, 0.2)}`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
