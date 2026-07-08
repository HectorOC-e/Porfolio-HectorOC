/** Fixed ambient background — grid + blobs, ported from Portfolio.dc.html. */
export default function AmbientBg() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: "var(--amb-op)",
        transition: "opacity 0.5s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(60% 50% at 20% 15%, rgba(56,89,255,0.18), transparent 60%), radial-gradient(50% 45% at 85% 20%, rgba(168,85,247,0.16), transparent 60%), radial-gradient(55% 50% at 60% 90%, rgba(34,211,238,0.12), transparent 60%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.5,
          backgroundImage:
            "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          animation: "gridMove 12s linear infinite",
          maskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          left: -120,
          top: -80,
          borderRadius: "50%",
          filter: "blur(90px)",
          background: "rgba(59,90,246,0.22)",
          animation: "blob 22s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          right: -100,
          top: 180,
          borderRadius: "50%",
          filter: "blur(90px)",
          background: "rgba(168,85,247,0.18)",
          animation: "blob 26s ease-in-out infinite reverse",
        }}
      />
    </div>
  );
}
