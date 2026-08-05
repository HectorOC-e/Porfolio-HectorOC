"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { CONTENT_TAG } from "@/lib/supabase/public";
import type { TablesInsert } from "@/lib/supabase/types";

export type ActionState = { ok: boolean; message?: string; error?: string };

function str(fd: FormData, key: string): string {
  return String(fd.get(key) ?? "").trim();
}
function optStr(fd: FormData, key: string): string | null {
  const v = str(fd, key);
  return v === "" ? null : v;
}
function num(fd: FormData, key: string): number {
  const n = Number(fd.get(key));
  return Number.isFinite(n) ? n : 0;
}
function bool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true" || v === "1";
}
/** Parse newline- or comma-separated text into a trimmed string array. */
function list(fd: FormData, key: string): string[] {
  return str(fd, key)
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function revalidateAll(extra?: string) {
  // Purge the cached PostgREST responses first. Without this, revalidatePath
  // re-renders the page from the same stale bodies and the edit stays invisible.
  revalidateTag(CONTENT_TAG);
  revalidatePath("/");
  if (extra) revalidatePath(extra);
}

async function db() {
  return createClient();
}

/* ------------------------------- profile -------------------------------- */
export async function saveProfile(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"profile"> = {
    singleton: true,
    nombre: str(fd, "nombre"),
    rol: str(fd, "rol"),
    tagline: str(fd, "tagline"),
    bio: str(fd, "bio"),
    foto_url: optStr(fd, "foto_url"),
    email: optStr(fd, "email"),
    telefono: optStr(fd, "telefono"),
    ubicacion: optStr(fd, "ubicacion"),
    github_url: optStr(fd, "github_url"),
    linkedin_url: optStr(fd, "linkedin_url"),
    twitter_url: optStr(fd, "twitter_url"),
    website_url: optStr(fd, "website_url"),
    updated_at: new Date().toISOString(),
  };
  const query = id
    ? supabase.from("profile").update(values).eq("id", id)
    : supabase.from("profile").upsert(values, { onConflict: "singleton" });
  const { error } = await query;
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/hero");
  revalidateAll("/admin/contact");
  return { ok: true, message: "Perfil guardado." };
}

/* ------------------------------- services ------------------------------- */
export async function upsertService(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"services"> = {
    titulo: str(fd, "titulo"),
    descripcion: str(fd, "descripcion"),
    color: optStr(fd, "color"),
    tags: list(fd, "tags"),
    orden: num(fd, "orden"),
  };
  const { error } = id
    ? await supabase.from("services").update(values).eq("id", id)
    : await supabase.from("services").insert(values);
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/stack");
  return { ok: true, message: id ? "Servicio actualizado." : "Servicio creado." };
}
export async function deleteService(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("services").delete().eq("id", id);
  revalidateAll("/admin/stack");
}

/* -------------------------------- skills -------------------------------- */
export async function upsertSkill(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"skills"> = {
    nombre: str(fd, "nombre"),
    categoria: str(fd, "categoria"),
    logo: optStr(fd, "logo"),
    orden: num(fd, "orden"),
  };
  const { error } = id
    ? await supabase.from("skills").update(values).eq("id", id)
    : await supabase.from("skills").insert(values);
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/stack");
  return { ok: true, message: id ? "Skill actualizada." : "Skill creada." };
}
export async function deleteSkill(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("skills").delete().eq("id", id);
  revalidateAll("/admin/stack");
}

/* ------------------------------ experience ------------------------------ */
export async function upsertExperience(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"experience"> = {
    empresa: str(fd, "empresa"),
    rol: str(fd, "rol"),
    ubicacion: optStr(fd, "ubicacion"),
    fecha_inicio: optStr(fd, "fecha_inicio"),
    fecha_fin: optStr(fd, "fecha_fin"),
    bullets: list(fd, "bullets"),
    tech_tags: list(fd, "tech_tags"),
    dot_color: optStr(fd, "dot_color") ?? "#22d3ee",
    orden: num(fd, "orden"),
  };
  const { error } = id
    ? await supabase.from("experience").update(values).eq("id", id)
    : await supabase.from("experience").insert(values);
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/experience");
  return { ok: true, message: id ? "Experiencia actualizada." : "Experiencia creada." };
}
export async function deleteExperience(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("experience").delete().eq("id", id);
  revalidateAll("/admin/experience");
}

/* ------------------------------- projects ------------------------------- */
export async function upsertProject(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"projects"> = {
    titulo: str(fd, "titulo"),
    descripcion_corta: str(fd, "descripcion_corta"),
    descripcion_larga: str(fd, "descripcion_larga"),
    imagen_url: optStr(fd, "imagen_url"),
    demo_url: optStr(fd, "demo_url"),
    repo_url: optStr(fd, "repo_url"),
    tech_tags: list(fd, "tech_tags"),
    estado: str(fd, "estado") || "En desarrollo",
    destacado: bool(fd, "destacado"),
    glyph: optStr(fd, "glyph"),
    bg: optStr(fd, "bg"),
    orden: num(fd, "orden"),
  };
  const { error } = id
    ? await supabase.from("projects").update(values).eq("id", id)
    : await supabase.from("projects").insert(values);
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/projects");
  return { ok: true, message: id ? "Proyecto actualizado." : "Proyecto creado." };
}
export async function deleteProject(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("projects").delete().eq("id", id);
  revalidateAll("/admin/projects");
}

/* ----------------------------- testimonials ----------------------------- */
export async function upsertTestimonial(_p: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = optStr(fd, "id");
  const values: TablesInsert<"testimonials"> = {
    nombre: str(fd, "nombre"),
    rol: str(fd, "rol"),
    texto: str(fd, "texto"),
    avatar_url: optStr(fd, "avatar_url"),
    orden: num(fd, "orden"),
  };
  const { error } = id
    ? await supabase.from("testimonials").update(values).eq("id", id)
    : await supabase.from("testimonials").insert(values);
  if (error) return { ok: false, error: error.message };
  revalidateAll("/admin/stack");
  return { ok: true, message: id ? "Testimonio actualizado." : "Testimonio creado." };
}
export async function deleteTestimonial(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("testimonials").delete().eq("id", id);
  revalidateAll("/admin/stack");
}

/* ------------------------------- messages ------------------------------- */
export async function markMessageRead(id: string, leido: boolean): Promise<void> {
  const supabase = await db();
  await supabase.from("contact_messages").update({ leido }).eq("id", id);
  revalidatePath("/admin/messages");
}
export async function deleteMessage(id: string): Promise<void> {
  const supabase = await db();
  await supabase.from("contact_messages").delete().eq("id", id);
  revalidatePath("/admin/messages");
}
