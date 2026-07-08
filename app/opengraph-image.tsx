import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Hector Osorio — Full-Stack Developer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#04050a",
          backgroundImage:
            "radial-gradient(60% 50% at 20% 15%, rgba(56,89,255,0.35), transparent 60%), radial-gradient(55% 50% at 90% 90%, rgba(168,85,247,0.3), transparent 60%)",
          color: "#f3f6ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 40 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "linear-gradient(135deg,#22d3ee,#8b5cf6)",
              color: "#04050a",
              fontSize: 54,
              fontWeight: 800,
            }}
          >
            H
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#9aa4bb" }}>hector.dev</div>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
          Hector Osorio
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#22d3ee" }}>
          Full-Stack Developer &amp; AI Engineer
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 26, color: "#9aa4bb" }}>
          Web · IA · Enterprise (SAP) · pair-programming con Claude
        </div>
      </div>
    ),
    { ...size },
  );
}
