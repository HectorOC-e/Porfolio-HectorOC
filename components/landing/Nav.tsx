import ThemeToggle from "@/components/ThemeToggle";

/** Sticky top nav, ported from Portfolio.dc.html. */
export default function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px clamp(20px,6vw,80px)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        background: "var(--nav)",
        borderBottom: "1px solid var(--brd)",
        transition: "background 0.5s ease, border-color 0.5s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 11,
          fontFamily: "var(--font-mono), monospace",
          fontWeight: 600,
          letterSpacing: "0.5px",
          color: "var(--heading)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            borderRadius: 8,
            background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
            color: "#04050a",
            fontWeight: 800,
          }}
        >
          H
        </span>
        <span style={{ fontSize: 15 }}>
          hector<span style={{ color: "#22d3ee" }}>.</span>dev
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(12px,2.4vw,30px)",
          fontSize: 14,
          color: "var(--dim)",
        }}
      >
        <span
          style={{ display: "flex", alignItems: "center", gap: "clamp(14px,2.4vw,30px)" }}
          className="max-[720px]:hidden"
        >
          <a href="#stack" className="font-mono no-underline text-inherit hover:text-cyan transition-colors">stack</a>
          <a href="#exp" className="font-mono no-underline text-inherit hover:text-cyan transition-colors">experiencia</a>
          <a href="#work" className="font-mono no-underline text-inherit hover:text-cyan transition-colors">proyectos</a>
        </span>
        <ThemeToggle />
        <a
          href="#contact"
          style={{
            display: "inline-block",
            padding: "9px 18px",
            borderRadius: 10,
            textDecoration: "none",
            color: "#04050a",
            fontWeight: 600,
            background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
            boxShadow: "0 0 20px rgba(34,211,238,0.4)",
          }}
        >
          Contactar
        </a>
      </div>
    </nav>
  );
}
