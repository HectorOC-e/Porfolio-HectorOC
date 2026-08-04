import type { CSSProperties, ReactNode } from "react";

const base: CSSProperties = {
  padding: "11px 14px",
  borderRadius: 10,
  background: "var(--panel-input)",
  border: "1px solid var(--brd-strong)",
  color: "var(--text)",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: 14,
  outline: "none",
  width: "100%",
};

const labelStyle: CSSProperties = {
  fontFamily: "var(--font-mono), monospace",
  fontSize: 12,
  color: "var(--mono)",
  marginBottom: 6,
  display: "block",
};

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} style={{ ...base, ...(props.style || {}) }} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} style={{ ...base, resize: "vertical", ...(props.style || {}) }} />;
}

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        padding: "clamp(16px,4vw,22px)",
        borderRadius: 16,
        background: "var(--panel)",
        border: "1px solid var(--brd)",
        boxShadow: "var(--card-shadow)",
        backdropFilter: "blur(12px)",
        animation: "fadeUp 0.4s both",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Grid2({ children }: { children: ReactNode }) {
  // Explicit breakpoint instead of auto-fit: a minmax() track never shrinks
  // below its own minimum, so narrow phones get a sideways scroll instead of
  // a stacked form.
  return (
    <div className="grid grid-cols-1 min-[520px]:grid-cols-2" style={{ gap: 14 }}>
      {children}
    </div>
  );
}
