"use client";

import { useFormState, useFormStatus } from "react-dom";
import { signIn, type LoginState } from "../actions";

const initial: LoginState = {};

const inputStyle: React.CSSProperties = {
  padding: "13px 15px",
  borderRadius: 11,
  background: "var(--panel-input)",
  border: "1px solid var(--brd-strong)",
  color: "var(--text)",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: 14,
  outline: "none",
  width: "100%",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        marginTop: 8,
        width: "100%",
        padding: 14,
        border: "none",
        borderRadius: 12,
        cursor: pending ? "wait" : "pointer",
        fontWeight: 700,
        fontSize: 15,
        color: "#04050a",
        background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
        backgroundSize: "200% 100%",
        boxShadow: "0 0 26px rgba(34,211,238,0.4)",
        animation: "glowPulse 6s ease-in-out infinite",
        opacity: pending ? 0.7 : 1,
      }}
    >
      {pending ? "Entrando…" : "Iniciar sesión"}
    </button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useFormState(signIn, initial);

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        <label style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: "var(--mono)" }}>email</label>
        <input name="email" type="email" placeholder="tu@email.com" style={inputStyle} required autoFocus />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        <label style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: "var(--mono)" }}>contraseña</label>
        <input name="password" type="password" placeholder="••••••••" style={inputStyle} required />
      </div>
      <SubmitButton />
      {state.error && (
        <p style={{ margin: 0, color: "#ff5f57", fontFamily: "var(--font-mono), monospace", fontSize: 13, animation: "fadeUp 0.4s both" }}>
          {state.error}
        </p>
      )}
    </form>
  );
}
