import Image from "next/image";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
import type { Profile } from "@/lib/supabase/queries";

export default function Hero({
  profile,
  roles,
}: {
  profile: Profile | null;
  roles: string[];
}) {
  const nombre = profile?.nombre || "Hector Osorio";
  const [first, ...rest] = nombre.split(" ");
  const bio =
    profile?.bio ||
    "Construyo productos web full-stack y sistemas potenciados por IA — de la interfaz al backend y la infraestructura. Rápido en shippear, obsesivo con el detalle.";

  return (
    <header
      style={{
        position: "relative",
        zIndex: 10,
        maxWidth: 1180,
        margin: "0 auto",
        padding: "clamp(60px,11vh,132px) clamp(20px,6vw,80px) 88px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "-14%",
          top: "-30%",
          width: "70%",
          height: "150%",
          zIndex: -1,
          pointerEvents: "none",
          opacity: "calc(var(--glow-op) * 0.5)",
          background:
            "conic-gradient(from 0deg, rgba(34,211,238,0.22), rgba(139,92,246,0.2), rgba(34,211,238,0.08), rgba(139,92,246,0.22))",
          filter: "blur(80px)",
          borderRadius: "50%",
          animation: "auroraSpin 32s linear infinite",
        }}
      />

      <Reveal style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 28 }}>
        <div
          style={{
            width: 88,
            height: 88,
            flex: "none",
            borderRadius: "50%",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--panel)",
            animation: "ring 5s ease-in-out infinite",
          }}
        >
          {profile?.foto_url ? (
            <Image src={profile.foto_url} alt={nombre} width={88} height={88} style={{ objectFit: "cover", width: 88, height: 88 }} />
          ) : (
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontWeight: 800,
                fontSize: 30,
                color: "#22d3ee",
              }}
            >
              {first?.[0] ?? "H"}
            </span>
          )}
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 14px",
            borderRadius: 100,
            border: "1px solid rgba(34,211,238,0.25)",
            background: "rgba(34,211,238,0.06)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: 12.5,
            color: "#22d3ee",
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 10px #22d3ee" }} />
          Disponible para nuevos proyectos
        </div>
      </Reveal>

      <Reveal style={{ position: "relative", marginTop: 6 }}>
        <div
          style={{
            position: "absolute",
            left: "-3%",
            top: "2%",
            width: "62%",
            height: "96%",
            background: "radial-gradient(closest-side, rgba(34,211,238,0.32), transparent 72%)",
            filter: "blur(58px)",
            opacity: "var(--glow-op)",
            animation: "glowPulse 6s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "2%",
            top: 0,
            width: "52%",
            height: "96%",
            background: "radial-gradient(closest-side, rgba(139,92,246,0.3), transparent 72%)",
            filter: "blur(62px)",
            opacity: "var(--glow-op)",
            animation: "glowPulse 7s ease-in-out infinite reverse",
            pointerEvents: "none",
          }}
        />
        <h1
          style={{
            position: "relative",
            margin: 0,
            fontSize: "clamp(54px,9.2vw,116px)",
            lineHeight: 0.96,
            fontWeight: 900,
            letterSpacing: "-0.045em",
            background: "var(--name-grad)",
            backgroundSize: "250% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            animation: "shimmer 7s ease-in-out infinite",
          }}
        >
          {first}
          <br />
          {rest.join(" ") || ""}
        </h1>
      </Reveal>

      <Reveal
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          marginTop: 22,
          padding: "11px 18px",
          borderRadius: 12,
          minWidth: "min(420px,86vw)",
          background: "var(--panel)",
          border: "1px solid var(--brd-strong)",
          backdropFilter: "blur(10px)",
          boxShadow: "var(--card-shadow)",
        }}
      >
        <span style={{ display: "flex", gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
        </span>
        <Typewriter roles={roles} />
      </Reveal>

      <Reveal>
        <p
          style={{
            maxWidth: 620,
            margin: "28px 0 0",
            fontSize: "clamp(16px,2vw,19px)",
            lineHeight: 1.7,
            color: "var(--dim)",
          }}
        >
          {bio}
        </p>
      </Reveal>

      <Reveal style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38 }}>
        <a
          href="#work"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "15px 28px",
            borderRadius: 12,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: 15,
            color: "#04050a",
            background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
            boxShadow: "0 0 28px rgba(34,211,238,0.45)",
          }}
        >
          Ver proyectos <span style={{ fontFamily: "var(--font-mono), monospace" }}>→</span>
        </a>
        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "15px 28px",
            borderRadius: 12,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: 15,
            color: "var(--text)",
            background: "var(--panel)",
            border: "1px solid var(--brd-strong)",
            backdropFilter: "blur(8px)",
          }}
        >
          Contactar
        </a>
      </Reveal>

      <Reveal
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          marginTop: 46,
          padding: "11px 16px",
          borderRadius: 12,
          background: "var(--panel)",
          border: "1px solid var(--brd)",
          backdropFilter: "blur(8px)",
        }}
      >
        <img src="https://cdn.simpleicons.org/anthropic/d97757" alt="Anthropic" style={{ width: 16, height: 16 }} />
        <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "var(--mono-strong)" }}>
          Flujo de trabajo <span style={{ color: "#d97757" }}>pair-programming con Claude</span>{" "}
          <span style={{ color: "var(--mono)" }}>·</span> Anthropic
        </span>
      </Reveal>
    </header>
  );
}
