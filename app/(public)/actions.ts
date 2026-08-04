"use server";

import { headers } from "next/headers";
import { createPublicClient } from "@/lib/supabase/public";

export type ContactState = { ok: boolean; error?: string };

/** Field length ceilings, so a single request cannot dump megabytes into the table. */
const LIMITS = { nombre: 120, email: 200, mensaje: 4000 } as const;

/** Minimum time a genuine visitor needs to read the form and type a message. */
const MIN_FILL_MS = 2500;

/** Per-IP throttle. */
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };

/**
 * In-memory throttle.
 *
 * Serverless instances are not shared, so this bounds abuse per warm instance
 * rather than globally — it raises the cost of casual spam, it is not a hard
 * guarantee. A durable limit would need a counter table or an edge KV store.
 */
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Opportunistic cleanup so the map cannot grow without bound.
  if (hits.size > 5000) {
    for (const [key, stamps] of hits) {
      if (stamps.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(key);
    }
  }
  return false;
}

async function clientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const mensaje = String(formData.get("mensaje") ?? "").trim();

  // Honeypot: a real browser leaves this off-screen field empty.
  if (String(formData.get("empresa_web") ?? "").trim() !== "") {
    // Report success so bots get no signal to adapt.
    return { ok: true };
  }

  // Time trap. Absent (JS disabled) means "unknown" and is allowed through.
  const mountedAt = Number(formData.get("_mounted_at"));
  if (Number.isFinite(mountedAt) && mountedAt > 0 && Date.now() - mountedAt < MIN_FILL_MS) {
    return { ok: true };
  }

  if (!nombre || !email || !mensaje) {
    return { ok: false, error: "Completa todos los campos." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "El email no es válido." };
  }
  if (
    nombre.length > LIMITS.nombre ||
    email.length > LIMITS.email ||
    mensaje.length > LIMITS.mensaje
  ) {
    return { ok: false, error: "El mensaje es demasiado largo." };
  }

  if (rateLimited(await clientIp())) {
    return { ok: false, error: "Demasiados envíos. Inténtalo de nuevo en unos minutos." };
  }

  const supabase = createPublicClient();
  const { error } = await supabase
    .from("contact_messages")
    .insert({ nombre, email, mensaje });

  if (error) {
    return { ok: false, error: "No se pudo enviar el mensaje. Intenta de nuevo." };
  }
  return { ok: true };
}
