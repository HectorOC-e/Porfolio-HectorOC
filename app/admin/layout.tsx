/** Admin base wrapper. Uses the SAME global tokens as the landing
 * (lib/design-tokens.css via app/globals.css) — no separate :root here. */
export default function AdminBaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      {/* calm ambient, inherited palette */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(50% 40% at 12% 0%, rgba(56,89,255,0.1), transparent 60%), radial-gradient(45% 40% at 100% 12%, rgba(168,85,247,0.09), transparent 60%)",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
