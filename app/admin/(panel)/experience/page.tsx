import { getExperience } from "@/lib/supabase/queries";
import { upsertExperience, deleteExperience } from "@/app/admin/crud-actions";
import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { Card, Field, Input, Textarea, Grid2 } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

export default async function ExperienceAdminPage() {
  const jobs = await getExperience();

  const fields = (j?: Awaited<ReturnType<typeof getExperience>>[number]) => (
    <>
      <Grid2>
        <Field label="empresa"><Input name="empresa" defaultValue={j?.empresa ?? ""} /></Field>
        <Field label="rol"><Input name="rol" defaultValue={j?.rol ?? ""} /></Field>
      </Grid2>
      <Grid2>
        <Field label="ubicación"><Input name="ubicacion" defaultValue={j?.ubicacion ?? ""} /></Field>
        <Field label="color del punto (hex)"><Input name="dot_color" defaultValue={j?.dot_color ?? "#22d3ee"} /></Field>
      </Grid2>
      <Grid2>
        <Field label="fecha inicio"><Input name="fecha_inicio" type="date" defaultValue={j?.fecha_inicio ?? ""} /></Field>
        <Field label="fecha fin (vacío = Presente)"><Input name="fecha_fin" type="date" defaultValue={j?.fecha_fin ?? ""} /></Field>
      </Grid2>
      <Field label="bullets (uno por línea)"><Textarea name="bullets" rows={4} defaultValue={j?.bullets.join("\n") ?? ""} /></Field>
      <Field label="tech tags (uno por línea o coma)"><Textarea name="tech_tags" rows={2} defaultValue={j?.tech_tags.join("\n") ?? ""} /></Field>
      <Field label="orden"><Input name="orden" type="number" defaultValue={j?.orden ?? 0} /></Field>
    </>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Experiencia</h1>

      <Card>
        <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 10 }}>Nueva experiencia</div>
        <ActionForm action={upsertExperience} saveLabel="Crear">{fields()}</ActionForm>
      </Card>

      {jobs.map((j) => (
        <Card key={j.id}>
          <ActionForm action={upsertExperience}>
            <input type="hidden" name="id" defaultValue={j.id} />
            {fields(j)}
          </ActionForm>
          <div style={{ marginTop: 12 }}>
            <DeleteButton id={j.id} action={deleteExperience} confirmText={`¿Eliminar "${j.rol} · ${j.empresa}"?`} />
          </div>
        </Card>
      ))}
    </div>
  );
}
