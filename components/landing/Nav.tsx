"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "#stack", label: "stack" },
  { href: "#exp", label: "experiencia" },
  { href: "#work", label: "proyectos" },
];

/** Sticky top nav. Below 720px the links collapse into a toggleable panel. */
export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close the panel when the viewport grows past the breakpoint, so the panel
  // can't stay mounted (and visually stranded) on rotate/resize.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 721px)");
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) setOpen(false);
    };
    onChange(mq);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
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
          justifyContent: "space-between",
          gap: 12,
          padding: "18px clamp(16px,6vw,80px)",
        }}
      >
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            fontFamily: "var(--font-mono), monospace",
            fontWeight: 600,
            letterSpacing: "0.5px",
            color: "var(--heading)",
            textDecoration: "none",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 30,
              height: 30,
              flex: "none",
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
        </a>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(10px,2.4vw,30px)",
            fontSize: 14,
            color: "var(--dim)",
          }}
        >
          {/*
            `display` must come from the class, not from `style`: an inline
            display always beats Tailwind's `hidden`, so the element would stay
            visible at every width.
          */}
          <span
            className="max-[720px]:hidden flex items-center"
            style={{ gap: "clamp(14px,2.4vw,30px)" }}
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-mono no-underline text-inherit hover:text-cyan transition-colors"
              >
                {l.label}
              </a>
            ))}
          </span>

          <ThemeToggle />

          <a
            href="#contact"
            className="max-[420px]:hidden inline-block"
            style={{
              padding: "9px 18px",
              borderRadius: 10,
              textDecoration: "none",
              color: "#04050a",
              fontWeight: 600,
              whiteSpace: "nowrap",
              background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
              boxShadow: "0 0 20px rgba(34,211,238,0.4)",
            }}
          >
            Contactar
          </a>

          {/* Hamburger — only rendered as visible below the links breakpoint. */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="nav-mobile-panel"
            className="min-[721px]:hidden inline-flex flex-col justify-center"
            style={{
              gap: 4,
              width: 38,
              height: 38,
              flex: "none",
              padding: 9,
              borderRadius: 10,
              cursor: "pointer",
              background: "var(--chip)",
              border: "1px solid var(--brd-strong)",
            }}
          >
            <span style={barStyle(open, "top")} />
            <span style={{ ...barStyle(open, "mid"), opacity: open ? 0 : 1 }} />
            <span style={barStyle(open, "bottom")} />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="nav-mobile-panel"
          className="min-[721px]:hidden"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            padding: "4px clamp(16px,6vw,80px) 14px",
            borderTop: "1px solid var(--brd)",
            animation: "fadeUp 0.25s both",
          }}
        >
          {[...LINKS, { href: "#contact", label: "contactar" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                padding: "12px 4px",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 15,
                color: "var(--dim)",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function barStyle(open: boolean, which: "top" | "mid" | "bottom"): React.CSSProperties {
  const base: React.CSSProperties = {
    display: "block",
    height: 2,
    width: "100%",
    borderRadius: 2,
    background: "var(--mono-strong)",
    transition: "transform 0.25s ease, opacity 0.2s ease",
  };
  if (!open) return base;
  if (which === "top") return { ...base, transform: "translateY(6px) rotate(45deg)" };
  if (which === "bottom") return { ...base, transform: "translateY(-6px) rotate(-45deg)" };
  return base;
}
