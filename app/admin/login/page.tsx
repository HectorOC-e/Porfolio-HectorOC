import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "min(420px, 100%)",
          padding: "clamp(28px,5vw,44px)",
          borderRadius: 22,
          background: "var(--panel)",
          border: "1px solid var(--brd-strong)",
          boxShadow: "var(--card-shadow)",
          backdropFilter: "blur(16px)",
          animation: "fadeUp 0.5s both",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 8 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              borderRadius: 9,
              background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
              color: "#04050a",
              fontFamily: "var(--font-mono), monospace",
              fontWeight: 800,
            }}
          >
            H
          </span>
          <span style={{ fontFamily: "var(--font-mono), monospace", fontWeight: 600, color: "var(--heading)" }}>
            hector<span style={{ color: "#22d3ee" }}>.</span>dev
          </span>
        </div>
        <h1 style={{ margin: "6px 0 4px", fontSize: 22, fontWeight: 800, color: "var(--heading)" }}>Panel de administración</h1>
        <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--dim)" }}>Ingresa para editar el contenido del portfolio.</p>
        <LoginForm />
      </div>
    </div>
  );
}
