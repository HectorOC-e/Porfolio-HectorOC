import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Cookie-less Supabase client for public, RLS-readable content.
 *
 * The cookie-aware client in `server.ts` calls `cookies()`, which opts the whole
 * route out of static rendering. The landing reads nothing user-specific, so it
 * uses this client instead and stays ISR-cacheable.
 *
 * Only use this for tables with a public read policy. Anything gated behind
 * `authenticated` (e.g. contact_messages) must go through `server.ts`.
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
