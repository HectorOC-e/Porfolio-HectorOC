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
  const { data } = await supabase.from("profile").select("*").limit(1).maybeSingle();
  return data;
}

export async function getServices(): Promise<Service[]> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("services").select("*").order("orden", { ascending: true });
  return data ?? [];
}

export async function getSkills(): Promise<Skill[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("skills")
    .select("*")
    .order("orden", { ascending: true });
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
  const { data } = await supabase
    .from("experience")
    .select("*")
    .order("orden", { ascending: true });
  return data ?? [];
}

export async function getProjects(): Promise<Project[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("orden", { ascending: true });
  return data ?? [];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("orden", { ascending: true });
  return data ?? [];
}

/** Authenticated-only (RLS): contact inbox. */
export async function getMessages(): Promise<ContactMessage[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}
