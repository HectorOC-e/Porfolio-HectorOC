import { signOut } from "@/app/admin/actions";

/** Header session indicator + logout. Uses brand `ring`/`pulseDot` animations
 * so the admin feels part of the same visual family as the landing. */
export default function SessionIndicator({ email }: { email: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 9,
          padding: "7px 14px",
          borderRadius: 100,
          border: "1px solid var(--brd-strong)",
          background: "var(--chip)",
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12.5,
          color: "var(--mono-strong)",
          maxWidth: "60vw",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            flex: "none",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#4ade80",
            boxShadow: "0 0 8px #4ade80",
            animation: "pulseDot 2s ease-in-out infinite",
          }}
        />
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email}</span>
      </div>
      <form action={signOut}>
        <button
          type="submit"
          style={{
            padding: "8px 14px",
            borderRadius: 10,
            cursor: "pointer",
            border: "1px solid var(--brd-strong)",
            background: "var(--panel)",
            color: "var(--dim)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: 12.5,
          }}
        >
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}
