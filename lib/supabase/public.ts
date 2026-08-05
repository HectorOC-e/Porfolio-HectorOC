import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/** Cache tag every content read is filed under, so admin writes can purge them. */
export const CONTENT_TAG = "content";

/** Ceiling on how stale a content read may be. Matches the landing's ISR window. */
export const CONTENT_REVALIDATE_SECONDS = 300;

/**
 * Cookie-less Supabase client for public, RLS-readable content.
 *
 * The cookie-aware client in `server.ts` calls `cookies()`, which opts the whole
 * route out of static rendering. The landing reads nothing user-specific, so it
 * uses this client instead and stays ISR-cacheable.
 *
 * Only use this for tables with a public read policy. Anything gated behind
 * `authenticated` (e.g. contact_messages) must go through `server.ts`.
 *
 * ## Why fetch is wrapped
 *
 * supabase-js runs through Next's patched `fetch`, which during static rendering
 * caches the response *indefinitely* by default. Page-level `revalidate` then
 * re-renders the page from those frozen bodies, so content saved in the admin
 * never surfaces however often the route revalidates. Deleted rows kept
 * rendering here until `.next/cache/fetch-cache` was wiped by hand.
 *
 * Giving every read an explicit TTL and a shared tag makes the Data Cache
 * bounded and purgeable: `revalidateTag(CONTENT_TAG)` in the admin actions
 * clears it the moment content changes.
 */
export function createPublicClient(options?: { cache?: boolean }) {
  const cache = options?.cache ?? true;

  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) =>
          fetch(input as RequestInfo, {
            ...init,
            ...(cache
              ? { next: { revalidate: CONTENT_REVALIDATE_SECONDS, tags: [CONTENT_TAG] } }
              : // A liveness probe must reach the database; a cached health
                // check reports the health of the cache, not of Supabase.
                { cache: "no-store" as const }),
          }),
      },
    },
  );
}
