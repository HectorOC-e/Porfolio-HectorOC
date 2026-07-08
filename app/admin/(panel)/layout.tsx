import { redirect } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import MobileNav from "@/components/admin/MobileNav";
import SessionIndicator from "@/components/admin/SessionIndicator";
import { createClient } from "@/lib/supabase/server";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Defense in depth (middleware already guards this).
  if (!user) redirect("/admin/login");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            padding: "14px clamp(18px,4vw,40px)",
            borderBottom: "1px solid var(--brd)",
            background: "var(--nav)",
            backdropFilter: "blur(14px)",
            position: "sticky",
            top: 0,
            zIndex: 20,
          }}
        >
          <a
            href="/"
            target="_blank"
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 13,
              color: "var(--dim)",
              textDecoration: "none",
            }}
          >
            ver landing ↗
          </a>
          <SessionIndicator email={user.email ?? "sesión activa"} />
        </header>
        <MobileNav />
        <main style={{ flex: 1, padding: "clamp(20px,4vw,40px)", maxWidth: 1000, width: "100%" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
