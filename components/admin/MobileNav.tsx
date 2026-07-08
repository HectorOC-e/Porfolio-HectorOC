"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV as NAV, isActive } from "./nav-items";

/** Horizontal, scrollable admin nav shown only when the sidebar is hidden (<820px). */
export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="min-[821px]:hidden"
      style={{
        display: "flex",
        gap: 8,
        overflowX: "auto",
        padding: "10px clamp(14px,4vw,24px)",
        borderBottom: "1px solid var(--brd)",
        background: "var(--nav)",
        backdropFilter: "blur(14px)",
        position: "sticky",
        top: 0,
        zIndex: 19,
      }}
    >
      {NAV.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            style={{
              flex: "none",
              padding: "7px 12px",
              borderRadius: 9,
              textDecoration: "none",
              fontSize: 12.5,
              whiteSpace: "nowrap",
              fontFamily: "var(--font-mono), monospace",
              color: active ? "#22d3ee" : "var(--dim)",
              background: active ? "rgba(34,211,238,0.08)" : "var(--chip)",
              border: active ? "1px solid rgba(34,211,238,0.28)" : "1px solid var(--brd)",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
