import { getSkills, getServices } from "@/lib/supabase/queries";
import { upsertSkill, deleteSkill, upsertService, deleteService } from "@/app/admin/crud-actions";
import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { Card, Field, Input, Textarea, Grid2 } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

export default async function StackAdminPage() {
  const [skills, services] = await Promise.all([getSkills(), getServices()]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Stack</h1>

      {/* ---------- Skills ---------- */}
      <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 style={{ margin: 0, fontSize: 17, color: "var(--heading)" }}>Skills</h2>

        <Card>
          <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 10 }}>Nueva skill</div>
          <ActionForm action={upsertSkill} saveLabel="Crear skill">
            <Grid2>
              <Field label="nombre"><Input name="nombre" placeholder="React" /></Field>
              <Field label="categoría"><Input name="categoria" placeholder="Frontend" /></Field>
              <Field label="logo (url)"><Input name="logo" placeholder="https://cdn.simpleicons.org/react" /></Field>
              <Field label="orden"><Input name="orden" type="number" defaultValue={0} /></Field>
            </Grid2>
          </ActionForm>
        </Card>

        {skills.map((s) => (
          <Card key={s.id}>
            <ActionForm action={upsertSkill}>
              <input type="hidden" name="id" defaultValue={s.id} />
              <Grid2>
                <Field label="nombre"><Input name="nombre" defaultValue={s.nombre} /></Field>
                <Field label="categoría"><Input name="categoria" defaultValue={s.categoria} /></Field>
                <Field label="logo (url)"><Input name="logo" defaultValue={s.logo ?? ""} /></Field>
                <Field label="orden"><Input name="orden" type="number" defaultValue={s.orden} /></Field>
              </Grid2>
            </ActionForm>
            <div style={{ marginTop: 12 }}>
              <DeleteButton id={s.id} action={deleteSkill} confirmText={`¿Eliminar la skill "${s.nombre}"?`} />
            </div>
          </Card>
        ))}
      </section>

      {/* ---------- Services ---------- */}
      <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 style={{ margin: 0, fontSize: 17, color: "var(--heading)" }}>Servicios</h2>

        <Card>
          <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 10 }}>Nuevo servicio</div>
          <ActionForm action={upsertService} saveLabel="Crear servicio">
            <Grid2>
              <Field label="título"><Input name="titulo" placeholder="Desarrollo Full-Stack" /></Field>
              <Field label="color (hex)"><Input name="color" placeholder="#22d3ee" /></Field>
            </Grid2>
            <Field label="descripción"><Textarea name="descripcion" rows={2} /></Field>
            <Field label="tags (uno por línea o separados por coma)"><Textarea name="tags" rows={2} placeholder="SPA / SSR&#10;Dashboards" /></Field>
            <Field label="orden"><Input name="orden" type="number" defaultValue={0} /></Field>
          </ActionForm>
        </Card>

        {services.map((s) => (
          <Card key={s.id}>
            <ActionForm action={upsertService}>
              <input type="hidden" name="id" defaultValue={s.id} />
              <Grid2>
                <Field label="título"><Input name="titulo" defaultValue={s.titulo} /></Field>
                <Field label="color (hex)"><Input name="color" defaultValue={s.color ?? ""} /></Field>
              </Grid2>
              <Field label="descripción"><Textarea name="descripcion" rows={2} defaultValue={s.descripcion} /></Field>
              <Field label="tags"><Textarea name="tags" rows={2} defaultValue={s.tags.join("\n")} /></Field>
              <Field label="orden"><Input name="orden" type="number" defaultValue={s.orden} /></Field>
            </ActionForm>
            <div style={{ marginTop: 12 }}>
              <DeleteButton id={s.id} action={deleteService} confirmText={`¿Eliminar el servicio "${s.titulo}"?`} />
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
