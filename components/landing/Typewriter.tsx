"use client";

import { useEffect, useState } from "react";

/** Terminal typewriter cycling through roles, ported from Portfolio.dc.html. */
export default function Typewriter({ roles }: { roles: string[] }) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (roles.length === 0) return;
    let ri = 0;
    let ci = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[ri % roles.length];
      if (!deleting) {
        ci++;
        setTyped(word.slice(0, ci));
        if (ci === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1400);
          return;
        }
      } else {
        ci--;
        setTyped(word.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          ri++;
        }
      }
      timer = setTimeout(tick, deleting ? 45 : 85);
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <span
      style={{
        fontFamily: "var(--font-mono), monospace",
        fontSize: "clamp(16px,2.4vw,24px)",
        fontWeight: 600,
        color: "var(--mono-strong)",
        minHeight: "1.3em",
      }}
    >
      <span style={{ color: "#22d3ee" }}>$</span> {typed}
      <span
        style={{
          display: "inline-block",
          width: 11,
          height: "1.05em",
          marginLeft: 2,
          verticalAlign: "-2px",
          background: "#22d3ee",
          animation: "blink 1s step-end infinite",
          boxShadow: "0 0 8px #22d3ee",
        }}
      />
    </span>
  );
}
