import { getProfile } from "@/lib/supabase/queries";
import { saveProfile } from "@/app/admin/crud-actions";
import ActionForm from "@/components/admin/ActionForm";
import { Card, Field, Input, Textarea, Grid2 } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

export default async function HeroAdminPage() {
  const profile = await getProfile();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Landing / Hero</h1>
      <p style={{ margin: "-8px 0 0", color: "var(--dim)", fontSize: 14 }}>
        Datos del perfil que alimentan el hero y el pie de contacto de la landing.
      </p>

      <Card>
        <ActionForm action={saveProfile}>
          {profile?.id ? <input type="hidden" name="id" defaultValue={profile.id} /> : null}
          <Grid2>
            <Field label="nombre"><Input name="nombre" defaultValue={profile?.nombre ?? ""} placeholder="Hector Osorio" /></Field>
            <Field label="rol"><Input name="rol" defaultValue={profile?.rol ?? ""} placeholder="Full-Stack Developer & AI Engineer" /></Field>
          </Grid2>
          <Field label="tagline"><Input name="tagline" defaultValue={profile?.tagline ?? ""} placeholder="Frase corta" /></Field>
          <Field label="bio"><Textarea name="bio" rows={4} defaultValue={profile?.bio ?? ""} /></Field>
          <Grid2>
            <Field label="foto_url"><Input name="foto_url" defaultValue={profile?.foto_url ?? ""} placeholder="https://…" /></Field>
            <Field label="ubicación"><Input name="ubicacion" defaultValue={profile?.ubicacion ?? ""} placeholder="Marcala, La Paz, Honduras" /></Field>
          </Grid2>
          <Grid2>
            <Field label="email"><Input name="email" type="email" defaultValue={profile?.email ?? ""} /></Field>
            <Field label="teléfono"><Input name="telefono" defaultValue={profile?.telefono ?? ""} /></Field>
          </Grid2>
          <Grid2>
            <Field label="github_url"><Input name="github_url" defaultValue={profile?.github_url ?? ""} placeholder="https://github.com/…" /></Field>
            <Field label="linkedin_url"><Input name="linkedin_url" defaultValue={profile?.linkedin_url ?? ""} placeholder="https://linkedin.com/in/…" /></Field>
          </Grid2>
          <Grid2>
            <Field label="twitter_url"><Input name="twitter_url" defaultValue={profile?.twitter_url ?? ""} /></Field>
            <Field label="website_url"><Input name="website_url" defaultValue={profile?.website_url ?? ""} /></Field>
          </Grid2>
        </ActionForm>
      </Card>
    </div>
  );
}
