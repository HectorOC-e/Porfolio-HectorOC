"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useFormState, useFormStatus } from "react-dom";
import type { ActionState } from "@/app/admin/crud-actions";

const initial: ActionState = { ok: false };

function SaveButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "11px 22px",
        border: "none",
        borderRadius: 11,
        cursor: pending ? "wait" : "pointer",
        fontWeight: 700,
        fontSize: 14,
        color: "#04050a",
        background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
        backgroundSize: "250% 100%",
        boxShadow: "0 0 24px rgba(34,211,238,0.35)",
        animation: "shimmer 7s ease-in-out infinite, glowPulse 6s ease-in-out infinite",
        opacity: pending ? 0.7 : 1,
      }}
    >
      {pending ? "Guardando…" : label}
    </button>
  );
}

export default function ActionForm({
  action,
  children,
  saveLabel = "Guardar",
  onSaved,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  children: ReactNode;
  saveLabel?: string;
  onSaved?: () => void;
}) {
  const [state, formAction] = useFormState(action, initial);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (state.ok && state.message) {
      setToast({ kind: "ok", text: state.message });
      onSaved?.();
    } else if (!state.ok && state.error) {
      setToast({ kind: "err", text: state.error });
    }
    if (state.ok || state.error) {
      const t = setTimeout(() => setToast(null), 3200);
      return () => clearTimeout(t);
    }
  }, [state, onSaved]);

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {children}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <SaveButton label={saveLabel} />
        {toast && (
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 13,
              color: toast.kind === "ok" ? "#4ade80" : "#ff5f57",
              animation: "toastIn 0.35s cubic-bezier(.2,.7,.2,1) both",
            }}
          >
            {toast.kind === "ok" ? "✓ " : "✕ "}
            {toast.text}
          </span>
        )}
      </div>
    </form>
  );
}
