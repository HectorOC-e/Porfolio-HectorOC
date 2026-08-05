export type Verdict = { embeddable: boolean; reason: string };

/**
 * Whether a response is a trustworthy source of framing headers.
 *
 * Bot-mitigation interstitials (Cloudflare in particular) are served to
 * datacenter IPs like Vercel's but not to real visitors, and they carry
 * `X-Frame-Options: SAMEORIGIN` of their own. Believing those headers marks a
 * perfectly embeddable site as blocked. Headers only describe the real page
 * when the response is a normal 2xx that was not mitigated.
 */
export function isConclusive(status: number, headers: Headers): boolean {
  if (status < 200 || status >= 300) return false;
  if (headers.get("cf-mitigated")) return false;
  return true;
}

/**
 * Decides whether a response's headers permit the page being framed by `origin`.
 *
 * `X-Frame-Options` is all-or-nothing for third parties: both `deny` and
 * `sameorigin` rule us out. CSP's `frame-ancestors` is the modern equivalent and
 * supersedes XFO when present, so an explicit directive must name us (or `*`).
 */
export function verdictFromHeaders(headers: Headers, origin: string): Verdict {
  const xfo = headers.get("x-frame-options")?.toLowerCase().trim();
  if (xfo === "deny" || xfo === "sameorigin" || xfo?.startsWith("allow-from")) {
    return { embeddable: false, reason: `x-frame-options: ${xfo}` };
  }

  const csp = headers.get("content-security-policy");
  if (csp) {
    const directive = csp
      .split(";")
      .map((d) => d.trim())
      .find((d) => d.toLowerCase().startsWith("frame-ancestors"));
    if (directive) {
      const sources = directive.split(/\s+/).slice(1).map((s) => s.toLowerCase().replace(/\/$/, ""));
      const self = origin.toLowerCase().replace(/\/$/, "");
      const allowed = sources.includes("*") || sources.includes(self);
      if (!allowed) {
        return { embeddable: false, reason: `csp frame-ancestors: ${sources.join(" ")}` };
      }
    }
  }

  return { embeddable: true, reason: "no framing restriction" };
}
