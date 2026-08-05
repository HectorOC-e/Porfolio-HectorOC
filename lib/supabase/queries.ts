import { createClient } from "./server";
import { createPublicClient } from "./public";
import type { Tables } from "./types";

export type Profile = Tables<"profile">;
export type Service = Tables<"services">;
export type Skill = Tables<"skills">;
export type Experience = Tables<"experience">;
export type Project = Tables<"projects">;
export type Testimonial = Tables<"testimonials">;
export type ContactMessage = Tables<"contact_messages">;

/**
 * Raised when the database could not be reached or refused a read.
 *
 * This exists so "the database is down" stops looking like "there is no
 * content". Swallowing the error with `data ?? []` is what made a paused
 * Supabase project render as a portfolio with no stack, no experience and no
 * projects — and, under ISR, get that empty page cached and served as if it
 * were intentional.
 *
 * Letting it throw means Next never caches the broken render: it keeps serving
 * the last good page and retries on the next revalidation. At build time it
 * fails the build, which leaves the previous deployment live. Both beat
 * publishing an empty portfolio.
 */
export class ContentUnavailableError extends Error {
  constructor(table: string, cause: string) {
    super(`No se pudo leer "${table}" de Supabase: ${cause}`);
    this.name = "ContentUnavailableError";
  }
}

/**
 * Escape hatch for builds that have no database behind them (CI compiles with
 * placeholder credentials). Never set this on a real deployment.
 */
const ALLOW_MISSING_CONTENT = process.env.ALLOW_MISSING_CONTENT === "1";

function check(table: string, error: { message: string } | null): void {
  if (!error) return;
  if (ALLOW_MISSING_CONTENT) return;
  throw new ContentUnavailableError(table, error.message);
}

/** Category -> brand styling for the Stack section (color / glow border / shadow bg). */
const CATEGORY_STYLE: Record<string, { color: string; glow: string; shadow: string }> = {
  Frontend: { color: "#22d3ee", glow: "rgba(34,211,238,0.45)", shadow: "rgba(34,211,238,0.1)" },
  Backend: { color: "#a855f7", glow: "rgba(168,85,247,0.45)", shadow: "rgba(168,85,247,0.1)" },
  "Bases de datos": { color: "#f59e0b", glow: "rgba(245,158,11,0.45)", shadow: "rgba(245,158,11,0.1)" },
  "AI/Tooling": { color: "#d97757", glow: "rgba(217,119,87,0.45)", shadow: "rgba(217,119,87,0.1)" },
  Enterprise: { color: "#4ade80", glow: "rgba(74,222,128,0.45)", shadow: "rgba(74,222,128,0.1)" },
};

const DEFAULT_STYLE = { color: "#22d3ee", glow: "rgba(34,211,238,0.45)", shadow: "rgba(34,211,238,0.1)" };

export function styleForCategory(categoria: string) {
  return CATEGORY_STYLE[categoria] ?? DEFAULT_STYLE;
}

export type StackGroup = {
  name: string;
  color: string;
  glow: string;
  shadow: string;
  items: { name: string; logo: string | null }[];
};

export async function getProfile(): Promise<Profile | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("profile").select("*").limit(1).maybeSingle();
  check("profile", error);
  return data;
}

export async function getServices(): Promise<Service[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("orden", { ascending: true });
  check("services", error);
  return data ?? [];
}

export async function getSkills(): Promise<Skill[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("orden", { ascending: true });
  check("skills", error);
  return data ?? [];
}

/** Group skills by categoria, preserving first-seen order, with brand styling. */
export function groupSkills(skills: Skill[]): StackGroup[] {
  const groups: StackGroup[] = [];
  const index = new Map<string, StackGroup>();
  for (const s of skills) {
    let group = index.get(s.categoria);
    if (!group) {
      const style = styleForCategory(s.categoria);
      group = { name: s.categoria, ...style, items: [] };
      index.set(s.categoria, group);
      groups.push(group);
    }
    group.items.push({ name: s.nombre, logo: s.logo });
  }
  return groups;
}

export async function getStackGroups(): Promise<StackGroup[]> {
  return groupSkills(await getSkills());
}

export async function getExperience(): Promise<Experience[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("experience")
    .select("*")
    .order("orden", { ascending: true });
  check("experience", error);
  return data ?? [];
}

export async function getProjects(): Promise<Project[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("orden", { ascending: true });
  check("projects", error);
  return data ?? [];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("orden", { ascending: true });
  check("testimonials", error);
  return data ?? [];
}

/** Authenticated-only (RLS): contact inbox. */
export async function getMessages(): Promise<ContactMessage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  check("contact_messages", error);
  return data ?? [];
}
