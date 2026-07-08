import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        panelInput: "var(--panel-input)",
        brd: "var(--brd)",
        brdStrong: "var(--brd-strong)",
        nav: "var(--nav)",
        heading: "var(--heading)",
        text: "var(--text)",
        dim: "var(--dim)",
        mono: "var(--mono)",
        monoStrong: "var(--mono-strong)",
        chip: "var(--chip)",
        // fixed brand accents (not theme-dependent)
        cyan: "#22d3ee",
        violet: "#8b5cf6",
        purple: "#a855f7",
        amber: "#f59e0b",
        anthropic: "#d97757",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "var(--card-shadow)",
      },
      backgroundImage: {
        nameGrad: "var(--name-grad)",
      },
      keyframes: {
        gridMove: {
          from: { backgroundPosition: "0 0, 0 0" },
          to: { backgroundPosition: "60px 60px, 60px 60px" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(40px,-30px) scale(1.1)" },
          "66%": { transform: "translate(-30px,20px) scale(0.95)" },
        },
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
        shimmer: { "0%": { backgroundPosition: "0% 0" }, "100%": { backgroundPosition: "250% 0" } },
        auroraSpin: { to: { transform: "rotate(360deg)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-7px)" } },
        glowPulse: {
          "0%,100%": { opacity: "calc(var(--glow-op) * 0.7)" },
          "50%": { opacity: "var(--glow-op)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.55)", opacity: "0.7" },
          "80%,100%": { transform: "scale(2)", opacity: "0" },
        },
        dotBeat: { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.14)" } },
        ring: {
          "0%,100%": { boxShadow: "0 0 0 2px var(--bg), 0 0 0 4px rgba(34,211,238,0.5), 0 0 26px rgba(34,211,238,0.4)" },
          "50%": { boxShadow: "0 0 0 2px var(--bg), 0 0 0 4px rgba(139,92,246,0.6), 0 0 30px rgba(139,92,246,0.5)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "none" },
        },
        toastIn: {
          from: { opacity: "0", transform: "translateY(16px) scale(0.97)" },
          to: { opacity: "1", transform: "none" },
        },
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
      },
      animation: {
        gridMove: "gridMove 12s linear infinite",
        blob: "blob 22s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        shimmer: "shimmer 7s ease-in-out infinite",
        auroraSpin: "auroraSpin 32s linear infinite",
        floaty: "floaty 2.4s ease-in-out infinite",
        glowPulse: "glowPulse 6s ease-in-out infinite",
        pulseRing: "pulseRing 2.6s ease-out infinite",
        dotBeat: "dotBeat 2.6s ease-in-out infinite",
        ring: "ring 5s ease-in-out infinite",
        fadeUp: "fadeUp 0.5s cubic-bezier(.2,.7,.2,1) both",
        toastIn: "toastIn 0.35s cubic-bezier(.2,.7,.2,1) both",
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
