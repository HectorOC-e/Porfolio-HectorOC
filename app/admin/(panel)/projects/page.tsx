import { getProjects } from "@/lib/supabase/queries";
import { upsertProject, deleteProject } from "@/app/admin/crud-actions";
import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { Card, Field, Input, Textarea, Grid2 } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

export default async function ProjectsAdminPage() {
  const projects = await getProjects();

  const fields = (p?: Awaited<ReturnType<typeof getProjects>>[number]) => (
    <>
      <Grid2>
        <Field label="título"><Input name="titulo" defaultValue={p?.titulo ?? ""} /></Field>
        <Field label="estado"><Input name="estado" defaultValue={p?.estado ?? "En desarrollo"} placeholder="En producción / En desarrollo" /></Field>
      </Grid2>
      <Field label="descripción corta"><Textarea name="descripcion_corta" rows={2} defaultValue={p?.descripcion_corta ?? ""} /></Field>
      <Field label="descripción larga"><Textarea name="descripcion_larga" rows={4} defaultValue={p?.descripcion_larga ?? ""} /></Field>
      <Grid2>
        <Field label="demo_url"><Input name="demo_url" defaultValue={p?.demo_url ?? ""} /></Field>
        <Field label="repo_url"><Input name="repo_url" defaultValue={p?.repo_url ?? ""} /></Field>
      </Grid2>
      <Grid2>
        <Field label="imagen_url"><Input name="imagen_url" defaultValue={p?.imagen_url ?? ""} /></Field>
        <Field label="glyph (inicial/emoji)"><Input name="glyph" defaultValue={p?.glyph ?? ""} maxLength={2} /></Field>
      </Grid2>
      <Grid2>
        <Field label="bg (css gradient)"><Input name="bg" defaultValue={p?.bg ?? ""} placeholder="linear-gradient(135deg,#22d3ee,#8b5cf6)" /></Field>
        <Field label="orden"><Input name="orden" type="number" defaultValue={p?.orden ?? 0} /></Field>
      </Grid2>
      <Field label="tech tags (uno por línea o coma)"><Textarea name="tech_tags" rows={2} defaultValue={p?.tech_tags.join("\n") ?? ""} /></Field>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "var(--dim)" }}>
        <input type="checkbox" name="destacado" defaultChecked={p?.destacado ?? false} /> destacado
      </label>
    </>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Proyectos</h1>

      <Card>
        <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 10 }}>Nuevo proyecto</div>
        <ActionForm action={upsertProject} saveLabel="Crear">{fields()}</ActionForm>
      </Card>

      {projects.map((p) => (
        <Card key={p.id}>
          <ActionForm action={upsertProject}>
            <input type="hidden" name="id" defaultValue={p.id} />
            {fields(p)}
          </ActionForm>
          <div style={{ marginTop: 12 }}>
            <DeleteButton id={p.id} action={deleteProject} confirmText={`¿Eliminar el proyecto "${p.titulo}"?`} />
          </div>
        </Card>
      ))}
    </div>
  );
}
