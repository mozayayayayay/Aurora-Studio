-- Aurora Studio initial cloud schema.
-- Apply in Supabase SQL Editor or via Supabase CLI.
-- RLS is enabled on every user-owned table. No service-role key belongs in clients.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  status text not null default 'active' check (status in ('active','archived')),
  version bigint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists projects_owner_updated_idx on public.projects(owner_id, updated_at desc);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant','agent','system')),
  agent_role text,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id, created_at);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  assigned_role text,
  status text not null default 'backlog' check (status in ('backlog','ready','assigned','in_progress','waiting','blocked','review','testing','approved','rejected','completed','cancelled')),
  checkpoint jsonb not null default '{}'::jsonb,
  version bigint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agent_events (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete set null,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists agent_events_project_created_idx on public.agent_events(project_id, created_at desc);

create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  changeset jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.artifacts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete set null,
  name text not null,
  storage_path text not null,
  media_type text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  preferences jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.usage_records (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  provider text not null,
  model text,
  input_tokens bigint,
  output_tokens bigint,
  estimated_cost numeric(14,8) not null default 0,
  quota_snapshot jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.owns_project(target_project uuid)
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.projects p
    where p.id = target_project and p.owner_id = auth.uid()
  );
$$;
revoke all on function public.owns_project(uuid) from public;
grant execute on function public.owns_project(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.tasks enable row level security;
alter table public.agent_events enable row level security;
alter table public.approvals enable row level security;
alter table public.artifacts enable row level security;
alter table public.user_preferences enable row level security;
alter table public.usage_records enable row level security;

create policy "profile owner access" on public.profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "project owner access" on public.projects for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "conversation owner access" on public.conversations for all to authenticated using (owner_id = auth.uid() and (project_id is null or public.owns_project(project_id))) with check (owner_id = auth.uid() and (project_id is null or public.owns_project(project_id)));
create policy "message owner access" on public.messages for all to authenticated using (owner_id = auth.uid() and exists (select 1 from public.conversations c where c.id = conversation_id and c.owner_id = auth.uid())) with check (owner_id = auth.uid() and exists (select 1 from public.conversations c where c.id = conversation_id and c.owner_id = auth.uid()));
create policy "task owner access" on public.tasks for all to authenticated using (owner_id = auth.uid() and public.owns_project(project_id)) with check (owner_id = auth.uid() and public.owns_project(project_id));
create policy "agent event owner access" on public.agent_events for all to authenticated using (owner_id = auth.uid() and public.owns_project(project_id)) with check (owner_id = auth.uid() and public.owns_project(project_id));
create policy "approval owner access" on public.approvals for all to authenticated using (owner_id = auth.uid() and public.owns_project(project_id)) with check (owner_id = auth.uid() and public.owns_project(project_id));
create policy "artifact owner access" on public.artifacts for all to authenticated using (owner_id = auth.uid() and public.owns_project(project_id)) with check (owner_id = auth.uid() and public.owns_project(project_id));
create policy "preferences owner access" on public.user_preferences for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "usage owner read" on public.usage_records for select to authenticated using (owner_id = auth.uid());
create policy "usage owner insert" on public.usage_records for insert to authenticated with check (owner_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id, display_name, avatar_url)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'), new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  insert into public.user_preferences(owner_id) values (new.id) on conflict (owner_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
