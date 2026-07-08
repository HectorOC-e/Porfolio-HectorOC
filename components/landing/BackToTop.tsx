"use client";

import { useEffect, useRef } from "react";

/** Floating back-to-top button, ported from Portfolio.dc.html. */
export default function BackToTop() {
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = btn.current;
      if (!el) return;
      const show = window.scrollY > 480;
      el.style.opacity = show ? "1" : "0";
      el.style.transform = show ? "translateY(0)" : "translateY(14px)";
      el.style.pointerEvents = show ? "auto" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      ref={btn}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      title="Volver arriba"
      aria-label="Volver arriba"
      style={{
        position: "fixed",
        right: "clamp(18px,3vw,34px)",
        bottom: "clamp(18px,3vw,34px)",
        zIndex: 55,
        width: 48,
        height: 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 14,
        cursor: "pointer",
        border: "1px solid var(--brd-strong)",
        background: "var(--panel)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: "#22d3ee",
        boxShadow: "0 8px 24px rgba(0,0,0,0.3), 0 0 18px rgba(34,211,238,0.22)",
        opacity: 0,
        transform: "translateY(14px)",
        pointerEvents: "none",
        transition:
          "opacity 0.35s ease, transform 0.35s cubic-bezier(.2,.7,.2,1), box-shadow 0.25s ease, border-color 0.25s ease",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
