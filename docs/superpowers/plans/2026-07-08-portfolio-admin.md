# Portfolio + Admin Panel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a Supabase-backed personal portfolio (public landing) plus a protected admin panel, both rendered from one unified design-token system extracted from `Portfolio.dc.html`.

**Architecture:** Next.js 14 App Router. Landing = server components reading Supabase (RLS anon read); contact form = server action insert. Admin = auth-guarded (middleware) server components + server-action CRUD. A single `lib/design-tokens.css` holds all tokens + keyframes; both route groups consume it; Tailwind maps utilities to the CSS vars.

**Tech Stack:** Next.js 14, TypeScript, pnpm, Tailwind, `@supabase/ssr`, Supabase (Postgres/Auth/RLS).

## Global Constraints

- Package manager: **pnpm** only.
- Portfolio.dc.html is the **single source of truth** for tokens/keyframes. Admin's `:root` (`--bg:#06070e`, `--panel2`, `--input`, `--mono:#828da6`) is deleted; admin inherits landing tokens.
- Dark theme default; light theme via `[data-theme="light"]` on `<html>`.
- Fonts: Inter + JetBrains Mono (Google Fonts).
- Secrets in `.env.local` (gitignored); `.env.example` committed. Never hardcode keys.
- Copy is Spanish (matches the design).
- Frequent commits, one per task.

---

### Task 1: Scaffold Next.js + Tailwind + tooling

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `app/layout.tsx`, `app/globals.css`, `app/(public)/page.tsx`.

**Interfaces:**
- Produces: working `pnpm dev` serving a placeholder landing at `/`.

- [ ] Init with `pnpm dlx create-next-app@14 . --ts --app --tailwind --eslint --src-dir=false --import-alias "@/*" --use-pnpm` (or manual scaffold if non-interactive). Verify Next 14.
- [ ] Add `.env.example` with `NEXT_PUBLIC_SUPABASE_URL=`, `NEXT_PUBLIC_SUPABASE_ANON_KEY=`. Ensure `.env.local` in `.gitignore`.
- [ ] Move default page into `app/(public)/page.tsx`; placeholder `<main>Hector Osorio</main>`.
- [ ] Run `pnpm dev`, confirm 200 at `/`.
- [ ] Commit: `chore: scaffold next 14 + tailwind + pnpm`.

### Task 2: Shared design tokens (CRITICAL)

**Files:**
- Create: `lib/design-tokens.css`
- Modify: `app/globals.css` (import tokens), `app/layout.tsx` (fonts, `data-theme="dark"` default), `tailwind.config.ts`.

**Interfaces:**
- Produces: CSS vars available on `:root`/`[data-theme]`; keyframes `gridMove, blob, blink, ring, shimmer, auroraSpin, floaty, glowPulse, pulseRing, dotBeat, fadeUp, toastIn, pulseDot`; Tailwind tokens mapping to vars.

- [ ] Write `lib/design-tokens.css`: `:root` = Portfolio dark tokens (verbatim values from spec §3); `[data-theme="light"]` = Portfolio light overrides; all 13 keyframes; base `body{background:var(--bg)}`, `::selection`, placeholder color, scrollbar (from admin).
- [ ] `@import "../lib/design-tokens.css";` at top of `globals.css`; keep Tailwind directives.
- [ ] `layout.tsx`: load Inter + JetBrains Mono via `next/font/google` (CSS var `--font-inter`, `--font-mono`); `<html data-theme="dark" lang="es">`.
- [ ] `tailwind.config.ts`: extend `colors` (bg, panel, panelInput, brd, brdStrong, nav, heading, text, dim, mono, monoStrong, chip → `var(--…)`), `fontFamily`, `keyframes`/`animation` referencing the vars, `boxShadow.card:'var(--card-shadow)'`.
- [ ] Manual check: temporary element using `bg-bg`, `text-heading`, `animate-shimmer` renders; toggling `<html data-theme="light">` in devtools flips colors.
- [ ] Commit: `feat: unified design tokens from Portfolio (single source of truth)`.

### Task 3: Supabase project + schema + RLS (via MCP)

**Files:**
- Create: `supabase/migrations/0001_init.sql` (mirror of applied migration, committed for reference).

**Interfaces:**
- Produces: live Supabase project; tables `profile, services, skills, experience, projects, testimonials, contact_messages`; RLS policies; project URL + anon key.

- [ ] Confirm org/region/name with user; `create_project` via Supabase MCP.
- [ ] `apply_migration` creating all 7 tables per spec §5 (arrays `text[]` for bullets/tech_tags; `profile` singleton with a `singleton bool default true unique`; timestamps).
- [ ] Enable RLS on all tables. Policies: anon `SELECT` on profile/services/skills/experience/projects/testimonials; anon `INSERT` on contact_messages; authenticated `ALL` on every table; **no** anon select on contact_messages.
- [ ] Write `.env.local` with project URL + anon key (from `get_project_url` / `get_publishable_keys`).
- [ ] Save the SQL into `supabase/migrations/0001_init.sql`.
- [ ] `get_advisors` (security) → confirm no RLS-disabled warnings.
- [ ] Commit: `feat: supabase schema + RLS (migration mirror)` (no secrets committed).

### Task 4: Supabase clients + generated types

**Files:**
- Create: `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/supabase/middleware.ts`, `lib/supabase/types.ts`, `middleware.ts`.

**Interfaces:**
- Produces: `createBrowserClient()`, `createServerClient()` (cookies), `updateSession(request)`; `Database` type; root middleware refreshing session + protecting `/admin`.

- [ ] Add `@supabase/ssr @supabase/supabase-js`.
- [ ] `client.ts`: browser client typed with `Database`.
- [ ] `server.ts`: async server client using `next/headers` cookies.
- [ ] `lib/supabase/middleware.ts`: `updateSession` refreshing tokens; if path starts `/admin` and not `/admin/login` and no user → redirect `/admin/login`.
- [ ] `middleware.ts`: matcher for app routes; calls `updateSession`.
- [ ] `generate_typescript_types` (MCP) → `lib/supabase/types.ts`.
- [ ] `pnpm tsc --noEmit` passes.
- [ ] Commit: `feat: supabase ssr clients, generated types, auth middleware`.

### Task 5: Typed query helpers

**Files:**
- Create: `lib/supabase/queries.ts`.

**Interfaces:**
- Produces: `getProfile()`, `getServices()`, `getSkills()` (grouped by categoria), `getExperience()` (desc by orden/fecha), `getProjects()` (orden, destacado), `getTestimonials()`, `getMessages()` (auth), and write helpers used by admin actions.

- [ ] Read helpers return typed rows; ordering per spec; return `[]`/`null` gracefully on empty.
- [ ] `getSkills()` returns `{ categoria, items[] }[]` shaped for the Stack section's `group` structure (name/color/glow/shadow/items).
- [ ] Basic unit test (Vitest) mocking the client for `getSkills` grouping.
- [ ] Run test → pass.
- [ ] Commit: `feat: typed supabase query helpers`.

### Task 6: Landing shell — Nav, ambient bg, loader, progress, back-to-top, footer, theme toggle

**Files:**
- Create: `components/ThemeToggle.tsx` (client), `components/landing/Nav.tsx`, `components/landing/AmbientBg.tsx`, `components/landing/ScrollProgress.tsx` (client), `components/landing/BackToTop.tsx` (client), `components/landing/Footer.tsx`, `components/landing/Reveal.tsx` (client, IntersectionObserver).
- Modify: `app/(public)/page.tsx`, `app/(public)/layout.tsx`.

**Interfaces:**
- Consumes: profile (for nav brand/name). Produces: composable landing chrome; `ThemeToggle` sets `document.documentElement.dataset.theme` + persists to localStorage.

- [ ] Port markup/styles from `Portfolio.dc.html` (sticky nav, blob/grid ambient, loader, scroll progress bar, back-to-top button, footer) to JSX using token utilities.
- [ ] `ThemeToggle`: reads localStorage on mount, toggles `data-theme`, shows label/dot.
- [ ] `Reveal`: wraps children, adds visible class on intersect (replaces `data-reveal`).
- [ ] Manual: nav + ambient + toggle render; theme switch works; back-to-top appears past 480px scroll.
- [ ] Commit: `feat: landing shell (nav, ambient, theme toggle, chrome)`.

### Task 7: Landing content sections from Supabase

**Files:**
- Create: `components/landing/Hero.tsx` (+ `Typewriter.tsx` client), `components/landing/Services.tsx`, `components/landing/Stack.tsx`, `components/landing/Experience.tsx`, `components/landing/Projects.tsx`, `components/landing/Testimonials.tsx` (client rotator), `components/landing/Contact.tsx` (+ `ContactForm.tsx` client), `app/(public)/actions.ts`.
- Modify: `app/(public)/page.tsx` (compose all).

**Interfaces:**
- Consumes: query helpers (Task 5). Produces: full landing reading DB; `submitContact(formData)` server action inserting into `contact_messages`.

- [ ] Each section ports its Portfolio markup, maps DB rows → the design's data shapes; empty state renders placeholder text, no crash.
- [ ] Hero: profile name/tagline/photo + typewriter over `roles` (from profile or a static roles list), availability chip, terminal card, Anthropic chip.
- [ ] Testimonials: seeded rows; client auto-rotate + dots (port logic).
- [ ] Contact: `ContactForm` calls `submitContact`; success/error inline.
- [ ] Manual: `pnpm dev` shows all sections with seeded data (after Task 10) — for now with empty states.
- [ ] Commit: `feat: landing sections wired to supabase`.

### Task 8: Admin auth + shell (unified tokens)

**Files:**
- Create: `app/admin/layout.tsx`, `app/admin/login/page.tsx` (+ `LoginForm.tsx` client), `app/admin/actions.ts` (signIn/signOut), `components/admin/Sidebar.tsx`, `components/admin/SessionIndicator.tsx`, `components/admin/Toast.tsx` (client), `components/admin/SaveButton.tsx` (client).

**Interfaces:**
- Consumes: server client, middleware guard. Produces: admin shell using **shared tokens** (no admin `:root`); sidebar sections dashboard/hero/stack/experience/projects/contact/messages; `SaveButton` (glowPulse/shimmer), `SessionIndicator` (ring/pulseDot), toast (toastIn).

- [ ] Port Admin Panel markup but strip its `<style>` `:root`; rely on `lib/design-tokens.css`. Map old `--panel2`→elevated panel, `--input`→`--panel-input`.
- [ ] Login: email/password → `signIn` server action → redirect `/admin`.
- [ ] `signOut` clears session → `/admin/login`.
- [ ] Manual: visiting `/admin` unauthenticated redirects to login; valid creds reach dashboard; background/glass/borders visually match landing.
- [ ] Commit: `feat: admin auth + shell on unified tokens`.

### Task 9: Admin CRUD sections + messages inbox

**Files:**
- Create: `app/admin/(sections)/hero/page.tsx`, `stack/page.tsx`, `experience/page.tsx`, `projects/page.tsx`, `contact/page.tsx`, `messages/page.tsx`, `dashboard/page.tsx`; `app/admin/crud-actions.ts`; `components/admin/forms/*` (ProfileForm, ServiceForm, SkillForm, ExperienceForm, ProjectForm, TestimonialForm).
- Modify: `lib/supabase/queries.ts` (write helpers).

**Interfaces:**
- Consumes: query helpers, auth server client. Produces: full CRUD via server actions with `revalidatePath`; forms use `fadeUp`, save shows toast.

- [ ] Server actions: upsert profile singleton; create/update/delete for services, skills, experience, projects, testimonials; list messages (read-only) + mark/delete.
- [ ] Each section page: list + form; arrays (bullets, tech_tags) edited as newline/comma inputs.
- [ ] Dashboard: counts + latest 5 messages.
- [ ] Manual: create a project in admin → appears on landing after revalidate.
- [ ] Commit: `feat: admin CRUD + messages inbox`.

### Task 10: Seed content + single admin user

**Files:**
- Create: `supabase/seed.sql` (committed reference).

**Interfaces:**
- Produces: DB populated with profile, 5 stack categories, 5 experience rows (placeholder bullets/tech, editable), Trading Journal SaaS project, education note, testimonials placeholders, socials.

- [ ] `apply_migration`/`execute_sql` seed per spec §5/§7. Experience close date for Agroindustrias left null (editable). Placeholder bullets/tech_tags per role.
- [ ] Create the single auth user (Hector, email `osoriohector89@gmail.com`) via MCP/dashboard; document that password is set out-of-band.
- [ ] Manual: landing renders seeded content end-to-end.
- [ ] Commit: `feat: seed content + admin user (reference SQL)`.

### Task 11: Verification pass

- [ ] Token parity: computed `--bg`, `--panel`, `--brd`, font-family identical on `/` and `/admin`.
- [ ] Auth: unauth `/admin`→login; login works; logout works.
- [ ] Data: landing sections read from Supabase (change a row in admin → reflected).
- [ ] Contact: submit inserts row; anon cannot select messages.
- [ ] `pnpm build` succeeds; `pnpm dev` preview per request §6.
- [ ] Commit: `chore: verification fixes` (if any).

## Self-Review

- Spec §3 tokens → Task 2. §4 landing → Tasks 6–7. §5 Supabase → Tasks 3–5, 10. §6 admin → Tasks 8–9. §7 seed → Task 10. §6-request preview → Task 11. All covered.
- Placeholders: experience bullets are intentional editable placeholders (per approved spec open item), not plan placeholders.
- Type consistency: `getSkills()` group shape reused by Stack section (Task 7) and SkillForm (Task 9); server client factory names consistent across Tasks 4/8/9.
