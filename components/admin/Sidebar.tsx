"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV as NAV, isActive } from "./nav-items";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 240,
        flex: "none",
        borderRight: "1px solid var(--brd)",
        background: "var(--nav)",
        backdropFilter: "blur(14px)",
        padding: "22px 16px",
        gap: 4,
        position: "sticky",
        top: 0,
        height: "100vh",
      }}
      // `display` must come from the class — an inline display beats `hidden`,
      // which is why the sidebar and the mobile nav were both showing at once.
      className="max-[820px]:hidden flex flex-col"
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px 20px" }}>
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
            fontFamily: "var(--font-mono), monospace",
            fontWeight: 800,
          }}
        >
          H
        </span>
        <span style={{ fontFamily: "var(--font-mono), monospace", fontWeight: 600, color: "var(--heading)", fontSize: 14 }}>
          admin
        </span>
      </div>

      {NAV.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              textDecoration: "none",
              fontSize: 14,
              fontFamily: "var(--font-mono), monospace",
              color: active ? "#22d3ee" : "var(--dim)",
              background: active ? "rgba(34,211,238,0.08)" : "transparent",
              border: active ? "1px solid rgba(34,211,238,0.28)" : "1px solid transparent",
              transition: "background 0.2s ease, color 0.2s ease, border-color 0.2s ease",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: active ? "#22d3ee" : "var(--mono)",
                boxShadow: active ? "0 0 8px #22d3ee" : "none",
              }}
            />
            {item.label}
          </Link>
        );
      })}
    </aside>
  );
}
