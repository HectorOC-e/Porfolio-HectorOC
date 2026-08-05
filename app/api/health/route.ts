import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Liveness check for the content database.
 *
 * Serves two purposes:
 *  - Monitoring. Returns 503 when Supabase cannot be read, which the landing
 *    page alone cannot tell you: under ISR a failed revalidation keeps serving
 *    the last good page, so the site looks fine while the database is down.
 *  - Keep-alive. Supabase pauses free projects after a stretch of inactivity,
 *    and a paused project is exactly how the portfolio went content-less. The
 *    scheduled workflow in .github/workflows/keepalive.yml pings this.
 *
 * Deliberately uncached — a cached health check is not a health check.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const startedAt = Date.now();

  try {
    const supabase = createPublicClient({ cache: false });
    const { count, error } = await supabase
      .from("skills")
      .select("id", { count: "exact", head: true });

    if (error) {
      return NextResponse.json(
        { ok: false, database: "unreachable", error: error.message },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { ok: true, database: "reachable", skills: count ?? 0, ms: Date.now() - startedAt },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return NextResponse.json(
      { ok: false, database: "unreachable", error: e instanceof Error ? e.message : String(e) },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
