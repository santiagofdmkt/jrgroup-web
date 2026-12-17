-- Tabla de consultas de la web de JR Group.
-- Para recrearla en otra cuenta: Supabase > SQL Editor > New query > pegar todo > Run.

create table public.jrgroup_leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  nombre text not null,
  telefono text not null,
  localidad text,
  tipo_ingreso text,
  grupo_familiar text,
  plan_interes text,
  prepaga text,
  prepagas text,
  gclid text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  origen_url text
);

-- Seguridad: nadie lee la tabla desde afuera. Solo la web, con la clave de servidor.
alter table public.jrgroup_leads enable row level security;
