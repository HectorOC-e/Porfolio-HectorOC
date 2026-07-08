"use client";

import { useEffect, useRef } from "react";

/** Top scroll-progress bar, ported from Portfolio.dc.html. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const de = document.documentElement;
      const max = de.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      if (bar.current) bar.current.style.width = p + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 60,
        background: "var(--brd)",
      }}
    >
      <div
        ref={bar}
        style={{
          height: "100%",
          width: "0%",
          background: "linear-gradient(90deg,#22d3ee,#8b5cf6,#a855f7)",
          boxShadow: "0 0 12px rgba(34,211,238,0.7)",
        }}
      />
    </div>
  );
}
