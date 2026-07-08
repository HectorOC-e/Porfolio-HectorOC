import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

async function count(table: "services" | "skills" | "experience" | "projects" | "testimonials" | "contact_messages") {
  const supabase = await createClient();
  const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const [services, skills, experience, projects, testimonials, messages] = await Promise.all([
    count("services"),
    count("skills"),
    count("experience"),
    count("projects"),
    count("testimonials"),
    count("contact_messages"),
  ]);
  const { data: recent } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  const tiles = [
    { label: "Servicios", value: services, href: "/admin/stack" },
    { label: "Skills", value: skills, href: "/admin/stack" },
    { label: "Experiencia", value: experience, href: "/admin/experience" },
    { label: "Proyectos", value: projects, href: "/admin/projects" },
    { label: "Testimonios", value: testimonials, href: "/admin/stack" },
    { label: "Mensajes", value: messages, href: "/admin/messages" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 16 }}>
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} style={{ textDecoration: "none" }}>
            <Card style={{ padding: 20 }}>
              <div style={{ fontSize: 30, fontWeight: 800, color: "var(--heading)", fontFamily: "var(--font-mono), monospace" }}>
                {t.value}
              </div>
              <div style={{ fontSize: 13, color: "var(--dim)", marginTop: 4 }}>{t.label}</div>
            </Card>
          </Link>
        ))}
      </div>

      <div>
        <h2 style={{ fontSize: 16, color: "var(--heading)", marginBottom: 12 }}>Mensajes recientes</h2>
        <Card>
          {recent && recent.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {recent.map((m) => (
                <div key={m.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, borderBottom: "1px solid var(--brd)", paddingBottom: 10 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "var(--heading)", fontSize: 14 }}>{m.nombre} <span style={{ color: "var(--mono)" }}>· {m.email}</span></div>
                    <div style={{ color: "var(--dim)", fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 520 }}>{m.mensaje}</div>
                  </div>
                  <span style={{ color: "var(--mono)", fontFamily: "var(--font-mono), monospace", fontSize: 12, whiteSpace: "nowrap" }}>
                    {new Date(m.created_at).toLocaleDateString("es")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, color: "var(--dim)", fontSize: 14 }}>Aún no hay mensajes.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
