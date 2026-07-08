"use client";

import { useTransition } from "react";

/** Generic delete button bound to a server action `(id) => Promise<void>`. */
export default function DeleteButton({
  id,
  action,
  label = "Eliminar",
  confirmText = "¿Eliminar este elemento?",
}: {
  id: string;
  action: (id: string) => Promise<void>;
  label?: string;
  confirmText?: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (window.confirm(confirmText)) {
          startTransition(() => action(id));
        }
      }}
      style={{
        padding: "9px 14px",
        borderRadius: 10,
        cursor: pending ? "wait" : "pointer",
        border: "1px solid rgba(255,95,87,0.35)",
        background: "rgba(255,95,87,0.08)",
        color: "#ff8079",
        fontFamily: "var(--font-mono), monospace",
        fontSize: 12.5,
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Eliminando…" : label}
    </button>
  );
}
