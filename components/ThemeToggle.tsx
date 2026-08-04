"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // The blocking script in <head> already resolved and applied the theme
    // (stored preference, else system). Adopt it instead of re-deciding.
    const applied = document.documentElement.dataset.theme;
    setTheme(applied === "light" ? "light" : "dark");
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  // Dot + label mirror the Portfolio design's toggle.
  const dot = theme === "dark" ? "#22d3ee" : "#f59e0b";
  const label = theme === "dark" ? "dark" : "light";

  return (
    <button
      onClick={toggle}
      title="Cambiar tema"
      aria-label="Cambiar tema"
      suppressHydrationWarning
      className="inline-flex items-center gap-2 cursor-pointer px-[13px] py-2 rounded-[10px] border border-brdStrong bg-chip text-monoStrong font-mono text-[12.5px] transition-colors hover:border-cyan/50 hover:text-cyan"
    >
      <span
        className="w-[9px] h-[9px] rounded-full"
        style={{ background: dot, boxShadow: `0 0 8px ${dot}` }}
      />
      {mounted ? label : "dark"}
    </button>
  );
}
