-- Agency Hub: clients & tasks aligned with Master_*_Import.csv column semantics
-- Replace sample data via CSV import or seed; adjust RLS for production.
--
-- Master_Clients_Import.csv → public.clients
--   Client Name → client_name (+ slug slugified)
--   Website, Contact Email, Contact Phone, Primary Contact → same snake_case cols
--   SEO Active / PPC Active / SMM Active → Yes/No → seo_active, ppc_active, smm_active (bool)
--   Health Status → green|yellow|red → health_status
--   Account Manager, Notes → account_manager, notes
--
-- Master_Tasks_Import.csv → public.tasks
--   Client Name → resolve to clients.id via join on import
--   Task → task, Status → status; Due Date, Priority → optional columns

create extension if not exists "pgcrypto";

-- ---------- clients ----------
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  client_name text not null,
  website text,
  contact_email text,
  contact_phone text,
  primary_contact text,
  seo_active boolean not null default false,
  ppc_active boolean not null default false,
  smm_active boolean not null default false,
  health_status text not null default 'green'
    check (health_status in ('green', 'yellow', 'red')),
  account_manager text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index clients_health_idx on public.clients (health_status);
create index clients_name_idx on public.clients (client_name);

-- ---------- tasks (CSV: Task, Status + link to client) ----------
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  task text not null,
  status text not null default 'Open',
  due_date date,
  priority text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index tasks_client_idx on public.tasks (client_id);
create index tasks_status_idx on public.tasks (status);

-- ---------- AI intelligence alerts (future: Google API insights) ----------
create table public.ai_alerts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients (id) on delete cascade,
  title text not null,
  body text,
  severity text not null default 'info'
    check (severity in ('info', 'warning', 'critical')),
  created_at timestamptz not null default now()
);

create index ai_alerts_client_idx on public.ai_alerts (client_id);
create index ai_alerts_created_idx on public.ai_alerts (created_at desc);

-- ---------- updated_at trigger ----------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger clients_updated_at
  before update on public.clients
  for each row execute procedure public.set_updated_at();

create trigger tasks_updated_at
  before update on public.tasks
  for each row execute procedure public.set_updated_at();

-- ---------- RLS (tighten in production; use auth.uid()) ----------
alter table public.clients enable row level security;
alter table public.tasks enable row level security;
alter table public.ai_alerts enable row level security;

-- Development-friendly: allow read/write with anon key (remove for production)
create policy "clients_select_all" on public.clients for select using (true);
create policy "clients_insert_all" on public.clients for insert with check (true);
create policy "clients_update_all" on public.clients for update using (true);

create policy "tasks_select_all" on public.tasks for select using (true);
create policy "tasks_insert_all" on public.tasks for insert with check (true);
create policy "tasks_update_all" on public.tasks for update using (true);

create policy "ai_alerts_select_all" on public.ai_alerts for select using (true);
create policy "ai_alerts_insert_all" on public.ai_alerts for insert with check (true);
