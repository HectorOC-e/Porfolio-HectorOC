"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { SectionHeading, sectionStyle } from "./Section";
import type { Testimonial } from "@/lib/supabase/queries";

type Item = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
  shadow: string;
  avatarBg: string;
};

const PLACEHOLDERS: Item[] = [
  {
    quote:
      "Hector transformó nuestra idea en un producto en producción en semanas. Su dominio del stack y su ojo para el detalle son excepcionales.",
    name: "María Fernández",
    role: "CTO · Nebula Labs",
    initials: "MF",
    accent: "#22d3ee",
    shadow: "rgba(34,211,238,0.18)",
    avatarBg: "linear-gradient(135deg,#22d3ee,#38bdf8)",
  },
  {
    quote:
      "Pocas veces trabajas con alguien que entiende negocio y código a la vez. Integró IA en nuestro flujo y multiplicó la productividad del equipo.",
    name: "Daniel Ortega",
    role: "Head of Product · Vortex AI",
    initials: "DO",
    accent: "#a855f7",
    shadow: "rgba(168,85,247,0.18)",
    avatarBg: "linear-gradient(135deg,#a855f7,#8b5cf6)",
  },
  {
    quote:
      "Entrega impecable, comunicación clara y cero drama. Es el tipo de developer que quieres en cualquier proyecto crítico.",
    name: "Laura Giménez",
    role: "Engineering Manager · Deloitte",
    initials: "LG",
    accent: "#4ade80",
    shadow: "rgba(74,222,128,0.18)",
    avatarBg: "linear-gradient(135deg,#4ade80,#22d3ee)",
  },
];

const ACCENTS = ["#22d3ee", "#a855f7", "#4ade80", "#f59e0b"];

function toItem(t: Testimonial, i: number): Item {
  const accent = ACCENTS[i % ACCENTS.length];
  const initials = t.nombre
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return {
    quote: t.texto,
    name: t.nombre,
    role: t.rol,
    initials,
    accent,
    shadow: accent.replace(")", ",0.18)").replace("#", "rgba("), // not used; kept simple below
    avatarBg: `linear-gradient(135deg,${accent},#38bdf8)`,
  };
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const items = testimonials.length > 0 ? testimonials.map(toItem) : PLACEHOLDERS;
  const [ti, setTi] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    // Auto-advancing content is motion; honour the user's system preference.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (paused.current) return;
      setTi((prev) => (prev + 1) % items.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[ti] ?? items[0];
  const shadow = `${current.accent}2e`;

  return (
    <section id="testimonials" style={sectionStyle()}>
      <SectionHeading index="05" eyebrow="TESTIMONIOS" title="Lo que dicen de mí" accent="#a855f7" />
      <div
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        style={{ maxWidth: 780, margin: "0 auto" }}
      >
        <Reveal
          style={{
            position: "relative",
            padding: "clamp(30px,4vw,46px)",
            borderRadius: 24,
            overflow: "hidden",
            background: "var(--panel)",
            border: "1px solid var(--brd-strong)",
            boxShadow: "var(--card-shadow)",
            backdropFilter: "blur(14px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.6,
              pointerEvents: "none",
              background: `radial-gradient(70% 90% at 100% 0%, ${shadow}, transparent 60%)`,
            }}
          />
          {/* Decorative — hidden on narrow screens where it lands on the quote. */}
          <div
            aria-hidden="true"
            className="max-[560px]:hidden"
            style={{
              position: "absolute",
              top: 20,
              right: 30,
              fontFamily: "Georgia,serif",
              fontSize: 100,
              lineHeight: 0.5,
              color: current.accent,
              opacity: 0.28,
              pointerEvents: "none",
            }}
          >
            &rdquo;
          </div>
          <div ref={cardRef} style={{ position: "relative" }}>
            <p
              style={{
                margin: "0 0 28px",
                fontSize: "clamp(18px,2.5vw,25px)",
                lineHeight: 1.55,
                fontWeight: 500,
                color: "var(--heading)",
                letterSpacing: "-0.01em",
              }}
            >
              {current.quote}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  flex: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  background: current.avatarBg,
                  color: "#04050a",
                  fontFamily: "var(--font-mono), monospace",
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {current.initials}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "var(--heading)" }}>{current.name}</span>
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: current.accent }}>
                  {current.role}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 10, marginTop: 28 }}>
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setTi(i)}
              aria-label={`Ver testimonio ${i + 1}`}
              aria-current={i === ti}
              style={{
                height: 8,
                width: i === ti ? 26 : 8,
                minWidth: 8,
                padding: 0,
                border: "none",
                borderRadius: 100,
                cursor: "pointer",
                background: i === ti ? current.accent : "var(--brd-strong)",
                boxShadow: i === ti ? `0 0 10px ${current.accent}` : "none",
                transition: "width 0.35s cubic-bezier(.2,.7,.2,1), background 0.35s ease, box-shadow 0.35s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
