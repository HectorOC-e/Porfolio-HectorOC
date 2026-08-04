import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 14,
        maxWidth: 620,
        margin: "0 auto",
        padding: "60px clamp(16px,6vw,80px)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: 13,
          letterSpacing: "1px",
          color: "#22d3ee",
        }}
      >
        404 / NO ENCONTRADO
      </span>
      <h1
        style={{
          margin: 0,
          fontSize: "clamp(30px,7vw,52px)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "var(--heading)",
        }}
      >
        Esta página no existe
      </h1>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "var(--dim)" }}>
        El enlace que seguiste puede estar roto o la página pudo haberse movido.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          marginTop: 8,
          padding: "13px 24px",
          borderRadius: 12,
          textDecoration: "none",
          fontWeight: 600,
          fontSize: 15,
          color: "#04050a",
          background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
        }}
      >
        Volver al inicio
      </Link>
    </div>
  );
}
