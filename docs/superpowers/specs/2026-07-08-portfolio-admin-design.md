# Portfolio + Admin Panel — Design

**Date:** 2026-07-08
**Owner:** Hector Osorio
**Status:** Draft for approval

## 1. Goal

A personal portfolio (public landing) plus a protected admin panel, both built from
two Claude Design files (`Portfolio.dc.html`, `Admin Panel.dc.html`) that currently
use **divergent** design-token systems. The landing and admin must feel like one
product. All landing content is driven from Supabase and editable through the admin.

## 2. Stack & Structure

- Next.js 14 (App Router) + TypeScript, **pnpm**, Tailwind CSS.
- Supabase (Postgres + Auth + RLS), accessed via `@supabase/ssr`.

```
/app
  layout.tsx                      # imports globals.css (tokens), fonts, sets data-theme
  (public)/
    page.tsx                      # landing, composes sections (server components)
    contact/actions.ts            # server action -> contact_messages
  admin/
    layout.tsx                    # protected shell (sidebar), session guard
    login/page.tsx                # Supabase Auth sign-in
    [section pages]               # dashboard, hero, stack, experience, projects, contact, messages
/components
  landing/                        # Hero, Services, Stack, Experience, Projects, Testimonials, Contact, Nav, Footer
  admin/                          # Sidebar, forms, Toast, SaveButton, SessionIndicator
  ThemeToggle.tsx                 # client, drives data-theme + localStorage
/lib
  design-tokens.css               # SINGLE source of tokens + keyframes (Portfolio = truth)
  supabase/
    client.ts                     # browser client
    server.ts                     # server client (cookies)
    middleware.ts                 # session refresh
    queries.ts                    # typed read/write helpers
    types.ts                      # generated DB types
/middleware.ts                    # protects /admin/*
```

## 3. CRITICAL — Unified Design System

**Portfolio.dc.html is the single source of truth.** Extract everything to
`lib/design-tokens.css`, imported once in `globals.css`. Both landing and admin
consume only this file.

### Tokens (from Portfolio, dark = default)
`--bg:#04050a`, `--panel:rgba(255,255,255,0.03)`, `--panel-input:rgba(255,255,255,0.04)`,
`--brd:rgba(255,255,255,0.08)`, `--brd-strong:rgba(255,255,255,0.14)`,
`--nav:rgba(6,8,16,0.55)`, `--heading:#f3f6ff`, `--text:#e8ecf4`, `--dim:#9aa4bb`,
`--mono:#8b93a8`, `--mono-strong:#c3cbe0`, `--chip:rgba(255,255,255,0.04)`,
`--grid:rgba(120,140,200,0.06)`, `--name-grad`, `--amb-op:1`, `--code-op:0.13`,
`--card-shadow:none`, `--glow-op:1`.

### Light theme
Full light override object ported from Portfolio's `themes.light`
(`--bg:#eef1f9`, `--panel:rgba(255,255,255,0.86)`, `--heading:#0c1424`, … `--glow-op:0.45`).
Applied via `[data-theme="light"]` on `<html>`.

### Keyframes (all 10 from Portfolio → shared file)
`gridMove, blob, blink, ring, shimmer, auroraSpin, floaty, glowPulse, pulseRing, dotBeat`
**plus** the 3 admin-specific ones merged into the same file: `fadeUp, toastIn, pulseDot`.

### Admin unification (what changes)
- **Delete** Admin's independent `:root` block. Admin's `--bg:#06070e`, `--panel2`,
  `--input`, `--mono:#828da6` are dropped.
- Admin inherits `--bg`, `--panel`, `--brd`, `--brd-strong`, `--heading`, `--text`,
  `--dim`, `--mono`, `--card-shadow`, `--glow-op` etc. **identical** to landing.
- Admin's old `--panel2` → reuse `--brd`/elevated `--panel`; old `--input` → `--panel-input`.
- Admin keeps `fadeUp` (form transitions) and `toastIn`/`pulseDot` (save toasts).
- Admin borrows brand anims **sparingly**: `glowPulse`/`shimmer` on the Save button,
  `ring`/`pulseDot` on the active-session indicator.

**Acceptance:** landing and admin side by side share the same background black, glass
card effect, border weight/color, and typography (Inter + JetBrains Mono).

### Tailwind mapping
`tailwind.config.ts` extends `colors`/`boxShadow`/`keyframes`/`animation` to reference
the CSS vars (e.g. `bg: 'var(--bg)'`), so utilities stay in sync with the token file.

## 4. Landing sections (from Portfolio.dc.html)

Hero, Services, Stack, Experience, Projects (Work), Testimonials, Contact + Nav,
scroll progress, back-to-top, page loader, theme toggle, footer. Rendered as **server
components** reading Supabase; small client components for typewriter, reveal-on-scroll,
theme toggle, testimonial rotator, contact form.

- **Hero/Services/Stack/Experience/Projects/Contact** → Supabase.
- **Testimonials** → placeholder content now (kept editable later); table created but
  seeded with the 3 design placeholders.
- **Contact form** → server action inserts into `contact_messages`.

## 5. Supabase

New project (org/region/name confirmed before creation). Tables:

- `profile` (singleton): nombre, rol, tagline, bio, foto_url, email, telefono, social links (jsonb or columns), ubicacion.
- `services`: titulo, descripcion, icono, color, orden.
- `skills`: nombre, categoria, icono/logo, orden.
- `experience`: empresa, rol, fecha_inicio, fecha_fin (nullable), bullets text[], tech_tags text[], orden, dot_color.
- `projects`: titulo, descripcion_corta, descripcion_larga, imagen_url, demo_url, repo_url, tech_tags text[], estado, destacado bool, orden, glyph, bg.
- `testimonials`: nombre, rol, texto, avatar_url, orden.
- `contact_messages`: nombre, email, mensaje, created_at.

### RLS
- Public **read** (anon): profile, services, skills, experience, projects, testimonials.
- `contact_messages`: **no public read**; public **insert** allowed (contact form),
  read/update/delete only for authenticated.
- **Write** (insert/update/delete) on all other tables: authenticated only.

### Auth
Supabase Auth email/password, **single user** (Hector). `/admin/*` guarded by
`middleware.ts` (redirect to `/admin/login` when no session). Admin writes run as the
authenticated user, satisfying RLS.

### Types & secrets
`generate_typescript_types` → `lib/supabase/types.ts`. Credentials in `.env.local`
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`; service role only if a
server-side admin-user bootstrap is needed) — never hardcoded. `.env.local` gitignored;
`.env.example` committed.

## 6. Admin panel (from Admin Panel.dc.html)

Sidebar sections (from design): **Dashboard, Landing/Hero, Stack, Experience,
Projects, Contact, Mensajes** — extended to full CRUD across content tables:

- Dashboard: counts + recent messages.
- Hero → `profile` singleton editor.
- Stack → `skills` + `services` CRUD.
- Experience → `experience` CRUD (bullets[], tech_tags[], reorder).
- Projects → `projects` CRUD (incl. Trading Journal SaaS long description, demo_url).
- Contact → `profile` contact fields / social links.
- Mensajes → read-only `contact_messages` inbox.
- Testimonials → simple CRUD (secondary priority).

Save actions show a `toastIn` toast; Save button uses `glowPulse`/`shimmer`; header
shows an active-session indicator (`ring`/`pulseDot`) + "Cerrar sesión".

## 7. Seed content

Profile, stack (5 categories), 5 experience entries (headers below), Trading Journal
SaaS project, education, socials — from the user's message.

Experience headers: ABAP FI Developer · La Colonia (Jan 2026–Present); Jefe de
Tecnología · Marcala (Oct 2024–Dec 2025); FullStack Junior · Agroindustrias Del Corral
(Aug 2023–?); Desarrollador Web · IPM (Feb–Apr 2023); Desarrollador de Aplicaciones ·
Bodega El Rancho (Jun–Oct 2022).

**OPEN ITEM:** detailed per-role `bullets` and `tech_tags` were referenced as
"already shared" but are not in this conversation. Plan: seed each role with concise
placeholder bullets + tech derived from role/context, all **editable in the admin**.
User fills real detail post-launch (or provides it before seeding). Also confirm the
Agroindustrias close date.

## 8. Data flow & errors

- Reads: server components call `lib/supabase/queries.ts` (anon client, RLS-enforced).
  Empty tables → sections render graceful empty states (no crash).
- Contact: server action validates + inserts; success/error surfaced in the form.
- Admin writes: server actions with the authenticated server client; optimistic toast
  on success, inline error on failure; `revalidatePath` to refresh.

## 9. Testing

- Token unification check: assert both routes resolve identical computed `--bg`,
  `--panel`, `--brd`, font-family.
- Query helpers unit-tested against types.
- Auth guard: unauthenticated `/admin` → redirect to login.
- Contact insert path (RLS: anon insert allowed, anon select denied).
- Manual: `pnpm dev` preview per section 6 of the request.

## 10. Out of scope (v1)

Blog, i18n, analytics, image uploads to storage (URLs pasted for now), multi-user
admin, email notifications on contact submit.
