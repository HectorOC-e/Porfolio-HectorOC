import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import type { Profile } from "@/lib/supabase/queries";

function buildSocials(profile: Profile | null) {
  const s: { label: string; href: string; logo?: string; dot?: string }[] = [];
  if (profile?.github_url) s.push({ label: "GitHub", href: profile.github_url, logo: "https://cdn.simpleicons.org/github/c3cbe0" });
  if (profile?.linkedin_url) s.push({ label: "LinkedIn", href: profile.linkedin_url, logo: "https://cdn.simpleicons.org/linkedin/0a66c2" });
  if (profile?.twitter_url) s.push({ label: "X", href: profile.twitter_url, logo: "https://cdn.simpleicons.org/x/c3cbe0" });
  if (profile?.website_url) s.push({ label: "Web", href: profile.website_url, dot: "#22d3ee" });
  if (profile?.email) s.push({ label: profile.email, href: `mailto:${profile.email}`, dot: "#a855f7" });
  return s;
}

export default function Contact({ profile }: { profile: Profile | null }) {
  const socials = buildSocials(profile);

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        zIndex: 10,
        maxWidth: 980,
        margin: "40px auto 0",
        padding: "60px clamp(16px,6vw,80px) 90px",
      }}
    >
      <Reveal
        style={{
          position: "relative",
          padding: "clamp(30px,5vw,56px)",
          borderRadius: 26,
          overflow: "hidden",
          background: "var(--panel)",
          border: "1px solid var(--brd-strong)",
          backdropFilter: "blur(16px)",
          boxShadow: "0 0 60px rgba(56,89,255,0.12)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.5,
            background:
              "radial-gradient(60% 80% at 100% 0%, rgba(168,85,247,0.16), transparent 60%), radial-gradient(50% 70% at 0% 100%, rgba(34,211,238,0.14), transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "#a855f7", letterSpacing: "1px" }}>
            06 / CONTACTO
          </div>
          <h2
            style={{
              margin: "12px 0 0",
              fontSize: "clamp(28px,7vw,52px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "var(--heading)",
            }}
          >
            ¿Construimos algo
            <br />
            juntos?
          </h2>
          <p style={{ margin: "16px 0 34px", fontSize: 16, lineHeight: 1.6, color: "var(--dim)", maxWidth: 460 }}>
            Cuéntame sobre tu proyecto. Respondo en menos de 24 horas.
          </p>

          <ContactForm />

          {socials.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 30,
                paddingTop: 26,
                borderTop: "1px solid var(--brd)",
              }}
            >
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "10px 16px",
                    borderRadius: 10,
                    textDecoration: "none",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 13,
                    color: "var(--mono-strong)",
                    background: "var(--chip)",
                    border: "1px solid var(--brd)",
                  }}
                >
                  {s.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.logo}
                      alt=""
                      width={14}
                      height={14}
                      loading="lazy"
                      decoding="async"
                      style={{ width: 14, height: 14, flex: "none", objectFit: "contain" }}
                    />
                  ) : null}
                  {s.dot ? <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, boxShadow: `0 0 8px ${s.dot}` }} /> : null}
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </Reveal>
      <Footer />
    </section>
  );
}
