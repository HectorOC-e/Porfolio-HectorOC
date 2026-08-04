/** Supabase storage host, derived from the project URL so it tracks the env. */
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

/**
 * Security headers.
 *
 * No Content-Security-Policy yet: the UI is built almost entirely from inline
 * `style` objects, so any workable policy would need `style-src 'unsafe-inline'`
 * and would be mostly decorative. Revisit once the inline styles are gone.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    /**
     * Scoped on purpose. A `hostname: "**"` pattern turns the deployment's image
     * optimizer into an open proxy that anyone can point at any host, burning
     * the account's transformation quota.
     *
     * Only the profile photo goes through next/image. Project, skill and social
     * images are operator-supplied URLs rendered as plain <img>, so they are not
     * constrained by this list.
     */
    remotePatterns: [
      ...(supabaseHost
        ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }]
        : []),
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
