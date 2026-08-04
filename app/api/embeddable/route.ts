import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { SITE_URL } from "@/lib/site";
import { verdictFromHeaders, type Verdict } from "@/lib/embeddable";

/**
 * Reports whether a project's demo URL can be shown inside an iframe.
 *
 * The client cannot work this out on its own: a refused frame still fires
 * `load`, and the browser parks it on an internal error page that is opaque to
 * cross-origin script. So the server reads the headers instead.
 *
 * SSRF guard: the URL must already exist as a `demo_url` in the projects table.
 * Arbitrary hosts are rejected, so this cannot be pointed at internal services.
 */
export const runtime = "nodejs";

const TIMEOUT_MS = 5000;

export async function GET(request: Request) {
  const target = new URL(request.url).searchParams.get("url");
  if (!target) {
    return NextResponse.json({ error: "missing url" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return NextResponse.json({ error: "unsupported protocol" }, { status: 400 });
  }

  // Allowlist: only URLs this portfolio actually publishes as a demo.
  const supabase = createPublicClient();
  const { data } = await supabase.from("projects").select("demo_url").eq("demo_url", target).limit(1);
  if (!data || data.length === 0) {
    return NextResponse.json({ error: "url not published by this site" }, { status: 403 });
  }

  let verdict: Verdict;
  try {
    const res = await fetch(target, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "portfolio-preview-check" },
    });
    verdict = verdictFromHeaders(res.headers, SITE_URL);
  } catch {
    // Unreachable from the server. Let the client try anyway — its own iframe
    // timeout is the backstop.
    verdict = { embeddable: true, reason: "check failed; deferring to the client" };
  }

  return NextResponse.json(verdict, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
