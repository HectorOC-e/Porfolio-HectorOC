"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "@/app/(public)/actions";

const initialState: ContactState = { ok: false };

const inputStyle: React.CSSProperties = {
  padding: "13px 15px",
  borderRadius: 11,
  background: "var(--panel-input)",
  border: "1px solid var(--brd-strong)",
  color: "var(--text)",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: 14,
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono), monospace",
  fontSize: 12,
  color: "var(--mono)",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        marginTop: 22,
        width: "100%",
        padding: 16,
        border: "none",
        borderRadius: 12,
        cursor: pending ? "wait" : "pointer",
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 700,
        fontSize: 15.5,
        color: "#04050a",
        background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
        backgroundSize: "200% 100%",
        boxShadow: "0 0 30px rgba(34,211,238,0.4)",
        opacity: pending ? 0.7 : 1,
      }}
    >
      {pending ? "Enviando…" : "Enviar mensaje →"}
    </button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useFormState(submitContact, initialState);
  // Time the form has been on screen. A submit that arrives within a couple of
  // seconds of mount is a script, not a person. Stamped in an effect rather than
  // at render so the server and client markup agree during hydration.
  const mountedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (mountedAt.current) mountedAt.current.value = String(Date.now());
  }, []);

  return (
    <form action={formAction}>
      {/* Honeypot: invisible to people, irresistible to form-filling bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="empresa_web">No rellenar</label>
        <input id="empresa_web" name="empresa_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={mountedAt} type="hidden" name="_mounted_at" defaultValue="" />

      <div className="grid grid-cols-1 min-[440px]:grid-cols-2" style={{ gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label style={labelStyle}>nombre</label>
          <input name="nombre" placeholder="Tu nombre" style={inputStyle} required />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <label style={labelStyle}>email</label>
          <input name="email" type="email" placeholder="tu@email.com" style={inputStyle} required />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 16 }}>
        <label style={labelStyle}>mensaje</label>
        <textarea name="mensaje" rows={4} placeholder="Hablemos de tu idea..." style={{ ...inputStyle, resize: "vertical" }} required />
      </div>

      <SubmitButton />

      {state.ok && (
        <p style={{ marginTop: 14, color: "#4ade80", fontFamily: "var(--font-mono), monospace", fontSize: 13, animation: "fadeUp 0.4s both" }}>
          ✓ Mensaje enviado. Te responderé en menos de 24 horas.
        </p>
      )}
      {!state.ok && state.error && (
        <p style={{ marginTop: 14, color: "#ff5f57", fontFamily: "var(--font-mono), monospace", fontSize: 13, animation: "fadeUp 0.4s both" }}>
          {state.error}
        </p>
      )}
    </form>
  );
}
