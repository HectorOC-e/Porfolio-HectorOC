import { getMessages } from "@/lib/supabase/queries";
import { Card } from "@/components/admin/Field";
import MessageActions from "@/components/admin/MessageActions";

export const dynamic = "force-dynamic";

export default async function MessagesAdminPage() {
  const messages = await getMessages();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Mensajes</h1>
      <p style={{ margin: "-8px 0 0", color: "var(--dim)", fontSize: 14 }}>
        Mensajes recibidos desde el formulario de contacto de la landing.
      </p>

      {messages.length === 0 ? (
        <Card><p style={{ margin: 0, color: "var(--dim)", fontSize: 14 }}>Aún no hay mensajes.</p></Card>
      ) : (
        messages.map((m) => (
          <Card key={m.id} style={{ opacity: m.leido ? 0.72 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  {!m.leido && <span style={{ width: 8, height: 8, flex: "none", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />}
                  <span style={{ color: "var(--heading)", fontSize: 15, fontWeight: 600 }}>{m.nombre}</span>
                  <a
                    href={`mailto:${m.email}`}
                    style={{
                      color: "var(--mono)",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: 12.5,
                      textDecoration: "none",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {m.email}
                  </a>
                </div>
                <p style={{ margin: "10px 0 0", color: "var(--dim)", fontSize: 14.5, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{m.mensaje}</p>
              </div>
              <span style={{ color: "var(--mono)", fontFamily: "var(--font-mono), monospace", fontSize: 12, whiteSpace: "nowrap" }}>
                {new Date(m.created_at).toLocaleString("es")}
              </span>
            </div>
            <div style={{ marginTop: 14 }}>
              <MessageActions id={m.id} leido={m.leido} />
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
