import { describe, it, expect } from "vitest";
import { verdictFromHeaders, isConclusive } from "./embeddable";

const ORIGIN = "https://portfolio-hector-oc.vercel.app";
const h = (init: Record<string, string>) => new Headers(init);

describe("verdictFromHeaders", () => {
  it("allows a response with no framing headers", () => {
    expect(verdictFromHeaders(h({}), ORIGIN).embeddable).toBe(true);
  });

  it.each(["DENY", "deny", "SAMEORIGIN", "sameorigin"])(
    "blocks x-frame-options: %s",
    (value) => {
      expect(verdictFromHeaders(h({ "x-frame-options": value }), ORIGIN).embeddable).toBe(false);
    },
  );

  it("blocks the legacy allow-from form", () => {
    const v = verdictFromHeaders(h({ "x-frame-options": "ALLOW-FROM https://other.test" }), ORIGIN);
    expect(v.embeddable).toBe(false);
  });

  it("blocks a frame-ancestors directive that excludes us", () => {
    const v = verdictFromHeaders(
      h({ "content-security-policy": "default-src 'self'; frame-ancestors 'self'" }),
      ORIGIN,
    );
    expect(v.embeddable).toBe(false);
    expect(v.reason).toContain("frame-ancestors");
  });

  it("allows frame-ancestors *", () => {
    const v = verdictFromHeaders(h({ "content-security-policy": "frame-ancestors *" }), ORIGIN);
    expect(v.embeddable).toBe(true);
  });

  it("allows frame-ancestors naming this origin, trailing slash and case aside", () => {
    const v = verdictFromHeaders(
      h({ "content-security-policy": `frame-ancestors 'self' ${ORIGIN.toUpperCase()}/` }),
      ORIGIN,
    );
    expect(v.embeddable).toBe(true);
  });

  it("ignores a CSP without a frame-ancestors directive", () => {
    const v = verdictFromHeaders(
      h({ "content-security-policy": "default-src 'self'; script-src 'self'" }),
      ORIGIN,
    );
    expect(v.embeddable).toBe(true);
  });
});

describe("isConclusive", () => {
  it("trusts a plain 200", () => {
    expect(isConclusive(200, h({}))).toBe(true);
  });

  it.each([403, 503, 429, 404, 301])("distrusts status %i", (status) => {
    expect(isConclusive(status, h({}))).toBe(false);
  });

  it("distrusts a Cloudflare-mitigated response even at 200", () => {
    // The exact case that made tjournalx.com look un-embeddable: Cloudflare
    // serves Vercel a challenge carrying its own X-Frame-Options.
    expect(
      isConclusive(200, h({ "cf-mitigated": "challenge", "x-frame-options": "SAMEORIGIN" })),
    ).toBe(false);
  });
});
