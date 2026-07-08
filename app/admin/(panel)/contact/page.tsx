import { getProfile } from "@/lib/supabase/queries";
import { saveProfile } from "@/app/admin/crud-actions";
import ActionForm from "@/components/admin/ActionForm";
import { Card, Field, Input, Grid2 } from "@/components/admin/Field";

export const dynamic = "force-dynamic";

export default async function ContactAdminPage() {
  const profile = await getProfile();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--heading)" }}>Contacto</h1>
      <p style={{ margin: "-8px 0 0", color: "var(--dim)", fontSize: 14 }}>
        Email, teléfono y redes que aparecen en la sección de contacto.
      </p>

      <Card>
        <ActionForm action={saveProfile}>
          {profile?.id ? <input type="hidden" name="id" defaultValue={profile.id} /> : null}
          {/* preserve non-contact fields */}
          <input type="hidden" name="nombre" defaultValue={profile?.nombre ?? ""} />
          <input type="hidden" name="rol" defaultValue={profile?.rol ?? ""} />
          <input type="hidden" name="tagline" defaultValue={profile?.tagline ?? ""} />
          <input type="hidden" name="bio" defaultValue={profile?.bio ?? ""} />
          <input type="hidden" name="foto_url" defaultValue={profile?.foto_url ?? ""} />
          <input type="hidden" name="ubicacion" defaultValue={profile?.ubicacion ?? ""} />

          <Grid2>
            <Field label="email"><Input name="email" type="email" defaultValue={profile?.email ?? ""} /></Field>
            <Field label="teléfono"><Input name="telefono" defaultValue={profile?.telefono ?? ""} /></Field>
          </Grid2>
          <Grid2>
            <Field label="github_url"><Input name="github_url" defaultValue={profile?.github_url ?? ""} /></Field>
            <Field label="linkedin_url"><Input name="linkedin_url" defaultValue={profile?.linkedin_url ?? ""} /></Field>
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
