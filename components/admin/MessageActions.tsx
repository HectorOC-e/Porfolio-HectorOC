"use client";

import { useTransition } from "react";
import { markMessageRead, deleteMessage } from "@/app/admin/crud-actions";

export default function MessageActions({ id, leido }: { id: string; leido: boolean }) {
  const [pending, start] = useTransition();

  return (
    <div style={{ display: "flex", gap: 8, flex: "none" }}>
      <button
        type="button"
        disabled={pending}
        onClick={() => start(() => markMessageRead(id, !leido))}
        style={{
          padding: "7px 12px",
          borderRadius: 9,
          cursor: "pointer",
          border: "1px solid var(--brd-strong)",
          background: "var(--chip)",
          color: leido ? "var(--mono)" : "#22d3ee",
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12,
        }}
      >
        {leido ? "marcar no leído" : "marcar leído"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (window.confirm("¿Eliminar este mensaje?")) start(() => deleteMessage(id));
        }}
        style={{
          padding: "7px 12px",
          borderRadius: 9,
          cursor: "pointer",
          border: "1px solid rgba(255,95,87,0.35)",
          background: "rgba(255,95,87,0.08)",
          color: "#ff8079",
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12,
        }}
      >
        eliminar
      </button>
    </div>
  );
}
