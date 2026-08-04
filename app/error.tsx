"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={shell}>
      <span style={eyebrow}>500 / ERROR</span>
      <h1 style={heading}>Algo se rompió</h1>
      <p style={body}>
        Se produjo un error inesperado al cargar esta sección. Puedes reintentar o volver al inicio.
      </p>
      {error.digest && <code style={digest}>digest: {error.digest}</code>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
        <button type="button" onClick={reset} style={primary}>
          Reintentar
        </button>
        <a href="/" style={secondary}>
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

const shell: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  gap: 14,
  maxWidth: 620,
  margin: "0 auto",
  padding: "60px clamp(16px,6vw,80px)",
};

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--font-mono), monospace",
  fontSize: 13,
  letterSpacing: "1px",
  color: "#f59e0b",
};

const heading: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(30px,7vw,52px)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: "var(--heading)",
};

const body: React.CSSProperties = {
  margin: 0,
  fontSize: 16,
  lineHeight: 1.65,
  color: "var(--dim)",
};

const digest: React.CSSProperties = {
  fontFamily: "var(--font-mono), monospace",
  fontSize: 12,
  color: "var(--mono)",
  padding: "6px 10px",
  borderRadius: 8,
  background: "var(--chip)",
  border: "1px solid var(--brd)",
};

const primary: React.CSSProperties = {
  padding: "13px 24px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
  fontFamily: "var(--font-inter), sans-serif",
  fontWeight: 600,
  fontSize: 15,
  color: "#04050a",
  background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
};

const secondary: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "13px 24px",
  borderRadius: 12,
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 15,
  color: "var(--text)",
  background: "var(--panel)",
  border: "1px solid var(--brd-strong)",
};
