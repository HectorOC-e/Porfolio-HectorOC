"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "./Reveal";
import type { Project } from "@/lib/supabase/queries";

const DEFAULT_BG = "linear-gradient(135deg,#22d3ee22,#8b5cf622)";

/** Width the scaled "desktop" preview is rendered at before being scaled down. */
const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

/**
 * How long to wait for the iframe's `load` event before assuming the target
 * refuses to be framed. Sites that send `X-Frame-Options: DENY` or a
 * `frame-ancestors` CSP produce a blank frame that we cannot inspect
 * cross-origin, so a timeout is the only signal available.
 */
const LOAD_TIMEOUT_MS = 12000;

function statusStyle(estado: string) {
  const e = estado.toLowerCase();
  if (e.includes("producción") || e.includes("produccion") || e.includes("activo")) {
    return { ink: "#4ade80", bg: "rgba(74,222,128,0.12)", glow: "rgba(74,222,128,0.25)" };
  }
  if (e.includes("desarrollo")) {
    return { ink: "#f59e0b", bg: "rgba(245,158,11,0.12)", glow: "rgba(245,158,11,0.25)" };
  }
  return { ink: "#22d3ee", bg: "rgba(34,211,238,0.12)", glow: "rgba(34,211,238,0.25)" };
}

function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const st = statusStyle(project.estado);
  const glyph = project.glyph || project.titulo.charAt(0).toUpperCase();
  const previewUrl = project.demo_url;
  const fallbackHref = project.demo_url || project.repo_url || undefined;

  const cardStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    borderRadius: 20,
    overflow: "hidden",
    background: "var(--panel)",
    border: "1px solid var(--brd)",
    boxShadow: "var(--card-shadow)",
    backdropFilter: "blur(12px)",
    textDecoration: "none",
    textAlign: "left",
    color: "inherit",
    padding: 0,
    font: "inherit",
    width: "100%",
  };

  const body = (
    <>
      <div style={{ position: "relative", height: 172, flex: "none", background: project.bg || DEFAULT_BG, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.35,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        {project.imagen_url ? (
          // Operator-supplied URL from an arbitrary host — intentionally not
          // next/image, so it is not bound by the scoped remotePatterns list.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imagen_url}
            alt={project.titulo}
            loading="lazy"
            decoding="async"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-mono), monospace",
              fontSize: 44,
              fontWeight: 700,
              color: "rgba(255,255,255,0.9)",
              textShadow: "0 0 20px rgba(0,0,0,0.4)",
            }}
          >
            {glyph}
          </div>
        )}
        <span
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 11px",
            borderRadius: 100,
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11,
            fontWeight: 600,
            color: st.ink,
            background: st.bg,
            boxShadow: `0 0 14px ${st.glow}`,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: st.ink }} />
          {project.estado}
        </span>
        {previewUrl && (
          <span
            style={{
              position: "absolute",
              left: 14,
              bottom: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "6px 12px",
              borderRadius: 100,
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11.5,
              fontWeight: 600,
              color: "#04050a",
              background: "rgba(255,255,255,0.92)",
            }}
          >
            ▷ Vista previa
          </span>
        )}
      </div>
      <div style={{ padding: "22px clamp(18px,4vw,24px) 26px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "var(--heading)" }}>{project.titulo}</h3>
        <p style={{ margin: "11px 0 18px", fontSize: 14.5, lineHeight: 1.6, color: "var(--dim)", flex: 1 }}>
          {project.descripcion_corta}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {project.tech_tags.map((t, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11.5,
                color: "#22d3ee",
                padding: "4px 10px",
                borderRadius: 7,
                background: "rgba(34,211,238,0.08)",
                border: "1px solid rgba(34,211,238,0.2)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <Reveal style={{ height: "100%" }}>
      {previewUrl ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Ver vista previa de ${project.titulo}`}
          style={{ ...cardStyle, cursor: "pointer" }}
        >
          {body}
        </button>
      ) : fallbackHref ? (
        <a href={fallbackHref} target="_blank" rel="noopener noreferrer" style={cardStyle}>
          {body}
        </a>
      ) : (
        <div style={cardStyle}>{body}</div>
      )}

      {open && previewUrl && (
        <PreviewModal
          url={previewUrl}
          title={project.titulo}
          repoUrl={project.repo_url}
          description={project.descripcion_larga || project.descripcion_corta}
          onClose={() => setOpen(false)}
        />
      )}
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */

type Mode = "desktop" | "fluid";

function PreviewModal({
  url,
  title,
  repoUrl,
  description,
  onClose,
}: {
  url: string;
  title: string;
  repoUrl: string | null;
  description: string;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  /**
   * Two different reasons to show the fallback, deliberately kept apart.
   *
   * `serverBlocked` is definitive — the target's own headers refuse framing, so
   * the iframe is pointless and gets unmounted. `timedOut` is only a guess that
   * the frame is stuck; a slow app on a phone hits it routinely. The frame stays
   * mounted in that case and the fallback clears itself if the load lands late.
   */
  const [serverBlocked, setServerBlocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const blocked = serverBlocked || (timedOut && !loaded);
  // A 1280px render scaled into a 360px phone is unreadable, so narrow screens
  // start on the fluid (1:1) view instead of the scaled desktop shot.
  const [mode, setMode] = useState<Mode>(() =>
    typeof window !== "undefined" && window.innerWidth < 640 ? "fluid" : "desktop",
  );
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to close + body scroll lock while the modal owns the screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  // Fit the fixed-width desktop render into whatever space the stage has.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || mode !== "desktop") return;
    const fit = () => setScale(el.clientWidth / DESKTOP_WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  /**
   * Ask the server whether the target allows framing.
   *
   * This cannot be decided in the browser: a refused frame still fires `load`,
   * and the browser then parks it on an internal error page that cross-origin
   * script cannot inspect. The server reads the headers instead.
   */
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/embeddable?url=${encodeURIComponent(url)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((v: { embeddable?: boolean } | null) => {
        if (!cancelled && v && v.embeddable === false) setServerBlocked(true);
      })
      .catch(() => {
        /* Inconclusive — the load timeout below still covers us. */
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  // Backstop for a frame that appears stuck. Advisory only — see `timedOut`.
  useEffect(() => {
    if (loaded || serverBlocked) return;
    const timer = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [loaded, serverBlocked]);

  const onLoad = useCallback(() => setLoaded(true), []);

  const iframe = (
    <iframe
      src={url}
      title={`Vista previa de ${title}`}
      onLoad={onLoad}
      loading="lazy"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      style={
        mode === "desktop"
          ? {
              width: DESKTOP_WIDTH,
              height: DESKTOP_HEIGHT,
              border: 0,
              transform: `scale(${scale})`,
              transformOrigin: "0 0",
              background: "#fff",
            }
          : { width: "100%", height: "100%", border: 0, background: "#fff" }
      }
    />
  );

  // Portalled to <body>: the card sits inside a [data-reveal] wrapper, and any
  // transform on an ancestor would re-anchor `position: fixed` to that element.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa de ${title}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(0px,3vw,32px)",
        background: "rgba(2,4,10,0.72)",
        backdropFilter: "blur(8px)",
        animation: "fadeUp 0.25s both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "min(1180px,100%)",
          height: "min(860px,100%)",
          borderRadius: "clamp(0px,2vw,18px)",
          overflow: "hidden",
          background: "var(--bg)",
          border: "1px solid var(--brd-strong)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
        }}
      >
        {/* browser chrome */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            padding: "10px clamp(12px,3vw,16px)",
            borderBottom: "1px solid var(--brd)",
            background: "var(--panel)",
          }}
        >
          <span className="max-[520px]:hidden flex" style={{ gap: 6, flex: "none" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
          </span>

          <span
            style={{
              flex: 1,
              minWidth: 0,
              padding: "6px 12px",
              borderRadius: 8,
              background: "var(--chip)",
              border: "1px solid var(--brd)",
              fontFamily: "var(--font-mono), monospace",
              fontSize: 12.5,
              color: "var(--mono-strong)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {hostOf(url)}
          </span>

          <span className="max-[640px]:hidden flex" style={{ gap: 4, flex: "none" }}>
            {(["desktop", "fluid"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                style={chipButton(mode === m)}
              >
                {m === "desktop" ? "escritorio" : "1:1"}
              </button>
            ))}
          </span>

          <a href={url} target="_blank" rel="noopener noreferrer" style={chipButton(false)}>
            abrir ↗
          </a>

          <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar vista previa" style={chipButton(false)}>
            ✕
          </button>
        </div>

        {/* stage */}
        <div ref={stageRef} style={{ position: "relative", flex: 1, overflow: "hidden", background: "var(--panel-input)" }}>
          {!serverBlocked && iframe}

          {!loaded && !blocked && (
            <div style={overlayStyle}>
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 13,
                  color: "var(--mono)",
                  animation: "pulseDot 2s ease-in-out infinite",
                }}
              >
                cargando vista previa…
              </span>
            </div>
          )}

          {blocked && (
            <div style={{ ...overlayStyle, flexDirection: "column", gap: 14, padding: 28, textAlign: "center" }}>
              <span style={{ fontSize: 30 }}>{serverBlocked ? "🔒" : "⏳"}</span>
              <strong style={{ fontSize: 16, color: "var(--heading)" }}>
                {serverBlocked
                  ? "Este sitio no permite incrustarse"
                  : "La vista previa está tardando demasiado"}
              </strong>
              <p style={{ margin: 0, maxWidth: 420, fontSize: 14, lineHeight: 1.6, color: "var(--dim)" }}>
                {description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 4 }}>
                <a href={url} target="_blank" rel="noopener noreferrer" style={primaryButton}>
                  Abrir el sitio ↗
                </a>
                {repoUrl && (
                  <a href={repoUrl} target="_blank" rel="noopener noreferrer" style={chipButton(false)}>
                    Ver código ↗
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

const overlayStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--bg)",
};

const primaryButton: React.CSSProperties = {
  padding: "11px 20px",
  borderRadius: 10,
  border: "none",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 14,
  color: "#04050a",
  background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
};

function chipButton(active: boolean): React.CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    flex: "none",
    padding: "6px 11px",
    borderRadius: 8,
    cursor: "pointer",
    textDecoration: "none",
    fontFamily: "var(--font-mono), monospace",
    fontSize: 12.5,
    lineHeight: 1.4,
    color: active ? "#22d3ee" : "var(--mono-strong)",
    background: active ? "rgba(34,211,238,0.08)" : "var(--chip)",
    border: active ? "1px solid rgba(34,211,238,0.28)" : "1px solid var(--brd)",
  };
}
