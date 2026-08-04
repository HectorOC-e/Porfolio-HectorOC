/**
 * Canonical origin, shared by metadata, sitemap and robots.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL — set this once you attach a custom domain.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — Vercel's stable production hostname
 *     (not the per-deployment URL), injected automatically on every build.
 *  3. Localhost, for `next dev`.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
