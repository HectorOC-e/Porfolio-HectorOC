-- ============================================================
-- Portfolio schema mirror (applied to project nenigjqakzkotcydwqod
-- via Supabase MCP migration "init_schema"). Committed for reference.
-- ============================================================

create extension if not exists pgcrypto;

create table public.profile (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique,
  nombre text not null default '',
  rol text not null default '',
  tagline text not null default '',
  bio text not null default '',
  foto_url text,
  email text,
  telefono text,
  ubicacion text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  website_url text,
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  titulo text not null default '',
  descripcion text not null default '',
  icono text,
  color text,
  tags text[] not null default '{}',
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  nombre text not null default '',
  categoria text not null default '',
  logo text,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table public.experience (
  id uuid primary key default gen_random_uuid(),
  empresa text not null default '',
  rol text not null default '',
  ubicacion text,
  fecha_inicio date,
  fecha_fin date,
  bullets text[] not null default '{}',
  tech_tags text[] not null default '{}',
  dot_color text default '#22d3ee',
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  titulo text not null default '',
  descripcion_corta text not null default '',
  descripcion_larga text not null default '',
  imagen_url text,
  demo_url text,
  repo_url text,
  tech_tags text[] not null default '{}',
  estado text not null default 'En desarrollo',
  destacado boolean not null default false,
  glyph text,
  bg text,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  nombre text not null default '',
  rol text not null default '',
  texto text not null default '',
  avatar_url text,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  nombre text not null default '',
  email text not null default '',
  mensaje text not null default '',
  leido boolean not null default false,
  created_at timestamptz not null default now()
);

-- RLS
alter table public.profile enable row level security;
alter table public.services enable row level security;
alter table public.skills enable row level security;
alter table public.experience enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.contact_messages enable row level security;

create policy "public read profile" on public.profile for select to anon, authenticated using (true);
create policy "public read services" on public.services for select to anon, authenticated using (true);
create policy "public read skills" on public.skills for select to anon, authenticated using (true);
create policy "public read experience" on public.experience for select to anon, authenticated using (true);
create policy "public read projects" on public.projects for select to anon, authenticated using (true);
create policy "public read testimonials" on public.testimonials for select to anon, authenticated using (true);

create policy "auth write profile" on public.profile for all to authenticated using (true) with check (true);
create policy "auth write services" on public.services for all to authenticated using (true) with check (true);
create policy "auth write skills" on public.skills for all to authenticated using (true) with check (true);
create policy "auth write experience" on public.experience for all to authenticated using (true) with check (true);
create policy "auth write projects" on public.projects for all to authenticated using (true) with check (true);
create policy "auth write testimonials" on public.testimonials for all to authenticated using (true) with check (true);

create policy "anon insert messages" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "auth read messages" on public.contact_messages for select to authenticated using (true);
create policy "auth update messages" on public.contact_messages for update to authenticated using (true) with check (true);
create policy "auth delete messages" on public.contact_messages for delete to authenticated using (true);
