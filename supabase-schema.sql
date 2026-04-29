-- =================================================================
-- MESA DE JUEVES - Esquema de base de datos
-- Pegá todo este archivo en el SQL Editor de Supabase y ejecutá.
-- =================================================================

-- TABLA: members (los críticos del grupo)
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  letter text not null,
  position int not null,
  created_at timestamptz default now()
);

-- TABLA: places (lugares evaluados o pendientes)
create table if not exists places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price_range text,
  address text,
  notes text,
  photo_url text,
  created_at timestamptz default now()
);

-- TABLA: votes (un voto por crítico por lugar)
create table if not exists votes (
  id uuid primary key default gen_random_uuid(),
  place_id uuid not null references places(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  scores jsonb not null default '{}'::jsonb,
  comment text,
  table_notes text,
  voted_at timestamptz default now(),
  unique (place_id, member_id)
);

-- ÍNDICES
create index if not exists votes_place_idx on votes(place_id);
create index if not exists votes_member_idx on votes(member_id);

-- ROW LEVEL SECURITY
alter table members enable row level security;
alter table places enable row level security;
alter table votes enable row level security;

-- Lectura pública (sin name de members → eso lo filtramos en código)
drop policy if exists "members_public_read" on members;
create policy "members_public_read" on members for select using (true);

drop policy if exists "places_public_read" on places;
create policy "places_public_read" on places for select using (true);

drop policy if exists "votes_public_read" on votes;
create policy "votes_public_read" on votes for select using (true);

-- Las escrituras NO tienen política → quedan bloqueadas para anon.
-- Solo el service_role (server-side) puede insertar/actualizar/borrar.

-- DATOS INICIALES: dos críticos por defecto
insert into members (name, letter, position) values
  ('Crítico A', 'A', 1),
  ('Crítico B', 'B', 2)
on conflict do nothing;
