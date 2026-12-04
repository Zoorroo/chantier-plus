-- Chantier+ schema.
-- Authorization lives in public.profiles. Do not trust metadata a user can edit.
-- The public share link is not an anon table policy: the Next.js server reads one
-- row with the secret key. anon has no grants on these tables.

create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role, supabase_auth_admin;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  constraint companies_name_not_blank check (length(btrim(name)) > 0)
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  company_id uuid not null references public.companies (id) on delete restrict,
  email text not null,
  full_name text not null,
  first_name text not null,
  initials text not null,
  role text not null,
  avatar_color text not null,
  constraint profiles_email_unique unique (email),
  constraint profiles_role_check check (role in ('conducteur', 'compagnon', 'client')),
  constraint profiles_initials_check check (char_length(initials) between 1 and 4)
);

create table public.chantiers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete restrict,
  name text not null,
  client_name text not null,
  address text not null,
  lots text not null,
  project_start date not null,
  project_end date not null,
  phase_label text not null,
  phase_start date not null,
  phase_end date not null,
  phase_color text not null,
  show_progress_on_bar boolean not null default false,
  status text not null,
  delay_days integer not null default 0,
  next_step text not null,
  next_step_on date,
  lead_id uuid not null references public.profiles (id) on delete restrict,
  share_token text not null,
  board_gantt boolean not null default false,
  list_rank integer not null default 100,
  created_at timestamptz not null default now(),
  constraint chantiers_share_token_unique unique (share_token),
  constraint chantiers_share_token_shape check (share_token ~ '^suivi-[A-Za-z0-9_-]{8,80}$'),
  constraint chantiers_status_check check (status in ('on_track', 'watch', 'delayed', 'reception', 'permit')),
  constraint chantiers_delay_nonnegative check (delay_days >= 0),
  constraint chantiers_project_dates check (project_end >= project_start),
  constraint chantiers_phase_dates check (phase_end >= phase_start)
);

create table public.memberships (
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  relation text not null,
  primary key (chantier_id, profile_id),
  constraint memberships_relation_check check (relation in ('client', 'crew', 'lead'))
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  lot text not null,
  title text not null,
  detail text not null default '',
  assignee_id uuid references public.profiles (id) on delete set null,
  due_on date,
  status text not null,
  kind text not null default 'task',
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  sort_order integer not null default 0,
  show_on_today boolean not null default false,
  today_color text,
  constraint tasks_status_check check (status in ('done', 'planned', 'to_confirm', 'snag')),
  constraint tasks_kind_check check (kind in ('task', 'snag')),
  constraint tasks_today_color_check check (today_color is null or today_color in ('green', 'blue', 'amber', 'red'))
);

create table public.photos (
  id uuid primary key default gen_random_uuid(),
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  task_id uuid references public.tasks (id) on delete set null,
  caption text not null,
  palette integer not null default 0,
  storage_path text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint photos_palette_check check (palette between 0 and 4)
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  name text not null,
  category text not null,
  created_at timestamptz not null default now()
);

create table public.time_entries (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete restrict,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  started_at timestamptz not null,
  ended_at timestamptz,
  hours numeric(6, 2),
  constraint time_entries_end_after_start check (ended_at is null or ended_at >= started_at),
  constraint time_entries_hours_nonnegative check (hours is null or hours >= 0)
);

create table public.activities (
  id uuid primary key default gen_random_uuid(),
  chantier_id uuid not null references public.chantiers (id) on delete cascade,
  actor_id uuid references public.profiles (id) on delete set null,
  actor_name text,
  body text not null,
  tone text not null,
  created_at timestamptz not null default now(),
  constraint activities_tone_check check (tone in ('green', 'blue', 'amber', 'red'))
);

-- ---------------------------------------------------------------------------
-- Indexes (foreign keys, filters, one open clock-in per person)
-- ---------------------------------------------------------------------------

create index profiles_company_id_idx on public.profiles (company_id);
create index chantiers_company_id_idx on public.chantiers (company_id);
create index chantiers_lead_id_idx on public.chantiers (lead_id);
create index chantiers_status_idx on public.chantiers (status);
create index memberships_profile_id_idx on public.memberships (profile_id);
create index tasks_chantier_id_idx on public.tasks (chantier_id);
create index tasks_assignee_id_idx on public.tasks (assignee_id);
create index tasks_created_by_idx on public.tasks (created_by);
create index tasks_open_due_idx on public.tasks (due_on) where status <> 'done';
create index photos_chantier_id_idx on public.photos (chantier_id);
create index photos_task_id_idx on public.photos (task_id);
create index photos_created_by_idx on public.photos (created_by);
create index documents_chantier_id_idx on public.documents (chantier_id);
create index time_entries_company_id_idx on public.time_entries (company_id);
create index time_entries_profile_started_idx on public.time_entries (profile_id, started_at);
create index time_entries_chantier_id_idx on public.time_entries (chantier_id);
create unique index time_entries_one_open_idx on public.time_entries (profile_id) where ended_at is null;
create index activities_chantier_id_idx on public.activities (chantier_id);
create index activities_actor_id_idx on public.activities (actor_id);
create index activities_created_at_idx on public.activities (created_at desc);

-- ---------------------------------------------------------------------------
-- Identity helpers. security definer so policies can read profiles without
-- recursing through profiles RLS. Each function only returns the caller's row.
-- ---------------------------------------------------------------------------

create or replace function private.current_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role
  from public.profiles p
  where p.id = (select auth.uid())
$$;

create or replace function private.current_company_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select p.company_id
  from public.profiles p
  where p.id = (select auth.uid())
$$;

create or replace function private.can_read_chantier(target uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    join public.chantiers c
      on c.id = target
     and c.company_id = p.company_id
    where p.id = (select auth.uid())
      and (
        p.role in ('conducteur', 'compagnon')
        or exists (
          select 1
          from public.memberships m
          where m.chantier_id = c.id
            and m.profile_id = p.id
            and m.relation = 'client'
        )
      )
  )
$$;

create or replace function private.can_operate(target uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    join public.chantiers c
      on c.id = target
     and c.company_id = p.company_id
    where p.id = (select auth.uid())
      and p.role in ('conducteur', 'compagnon')
  )
$$;

revoke all on function private.current_role() from public, anon;
revoke all on function private.current_company_id() from public, anon;
revoke all on function private.can_read_chantier(uuid) from public, anon;
revoke all on function private.can_operate(uuid) from public, anon;
grant execute on function private.current_role() to authenticated, service_role;
grant execute on function private.current_company_id() to authenticated, service_role;
grant execute on function private.can_read_chantier(uuid) to authenticated, service_role;
grant execute on function private.can_operate(uuid) to authenticated, service_role;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (
    id, company_id, email, full_name, first_name, initials, role, avatar_color
  ) values (
    new.id,
    (new.raw_app_meta_data ->> 'company_id')::uuid,
    new.email,
    coalesce(new.raw_app_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_app_meta_data ->> 'first_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_app_meta_data ->> 'initials', '??'),
    coalesce(new.raw_app_meta_data ->> 'role', 'compagnon'),
    coalesce(new.raw_app_meta_data ->> 'avatar_color', '#2F5BEA')
  );
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.handle_new_user() to supabase_auth_admin;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- ---------------------------------------------------------------------------
-- Privileges. anon cannot read operational tables. RLS still applies to
-- authenticated. The Data API would otherwise expose every new public table.
-- ---------------------------------------------------------------------------

revoke all on table
  public.companies,
  public.profiles,
  public.chantiers,
  public.memberships,
  public.tasks,
  public.photos,
  public.documents,
  public.time_entries,
  public.activities
from public, anon;

grant select on table public.companies, public.profiles to authenticated;
grant select, insert, update, delete on table
  public.chantiers,
  public.memberships,
  public.tasks,
  public.photos,
  public.documents,
  public.time_entries,
  public.activities
to authenticated;

alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.chantiers enable row level security;
alter table public.memberships enable row level security;
alter table public.tasks enable row level security;
alter table public.photos enable row level security;
alter table public.documents enable row level security;
alter table public.time_entries enable row level security;
alter table public.activities enable row level security;

alter table public.companies force row level security;
alter table public.profiles force row level security;
alter table public.chantiers force row level security;
alter table public.memberships force row level security;
alter table public.tasks force row level security;
alter table public.photos force row level security;
alter table public.documents force row level security;
alter table public.time_entries force row level security;
alter table public.activities force row level security;

-- ---------------------------------------------------------------------------
-- Policies
-- ---------------------------------------------------------------------------

create policy companies_select on public.companies
  for select to authenticated
  using (id = (select private.current_company_id()));

create policy profiles_select on public.profiles
  for select to authenticated
  using (
    id = (select auth.uid())
    or (
      company_id = (select private.current_company_id())
      and (select private.current_role()) in ('conducteur', 'compagnon')
    )
    or (
      (select private.current_role()) = 'client'
      and exists (
        select 1
        from public.chantiers c
        join public.memberships m
          on m.chantier_id = c.id
         and m.profile_id = (select auth.uid())
         and m.relation = 'client'
        where c.lead_id = profiles.id
      )
    )
  );

create policy chantiers_select on public.chantiers
  for select to authenticated
  using ((select private.can_read_chantier(id)));

create policy chantiers_insert on public.chantiers
  for insert to authenticated
  with check (
    (select private.current_role()) = 'conducteur'
    and company_id = (select private.current_company_id())
    and exists (
      select 1
      from public.profiles lead
      where lead.id = lead_id
        and lead.company_id = company_id
        and lead.role in ('conducteur', 'compagnon')
    )
  );

create policy chantiers_update on public.chantiers
  for update to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and company_id = (select private.current_company_id())
  )
  with check (
    (select private.current_role()) = 'conducteur'
    and company_id = (select private.current_company_id())
  );

create policy chantiers_delete on public.chantiers
  for delete to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and company_id = (select private.current_company_id())
  );

create policy memberships_select on public.memberships
  for select to authenticated
  using (
    profile_id = (select auth.uid())
    or (
      (select private.current_role()) in ('conducteur', 'compagnon')
      and exists (
        select 1
        from public.chantiers c
        where c.id = chantier_id
          and c.company_id = (select private.current_company_id())
      )
    )
  );

create policy memberships_insert on public.memberships
  for insert to authenticated
  with check (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy memberships_delete on public.memberships
  for delete to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy tasks_select on public.tasks
  for select to authenticated
  using ((select private.can_read_chantier(chantier_id)));

create policy tasks_insert on public.tasks
  for insert to authenticated
  with check (
    (select private.can_operate(chantier_id))
    and created_by = (select auth.uid())
  );

create policy tasks_update on public.tasks
  for update to authenticated
  using ((select private.can_operate(chantier_id)))
  with check ((select private.can_operate(chantier_id)));

create policy tasks_delete on public.tasks
  for delete to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy photos_select on public.photos
  for select to authenticated
  using ((select private.can_read_chantier(chantier_id)));

create policy photos_insert on public.photos
  for insert to authenticated
  with check (
    (select private.can_operate(chantier_id))
    and created_by = (select auth.uid())
  );

create policy photos_delete on public.photos
  for delete to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy documents_select on public.documents
  for select to authenticated
  using ((select private.can_read_chantier(chantier_id)));

create policy documents_insert on public.documents
  for insert to authenticated
  with check (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy documents_delete on public.documents
  for delete to authenticated
  using (
    (select private.current_role()) = 'conducteur'
    and (select private.can_operate(chantier_id))
  );

create policy time_entries_select on public.time_entries
  for select to authenticated
  using (
    company_id = (select private.current_company_id())
    and (select private.current_role()) in ('conducteur', 'compagnon')
  );

create policy time_entries_insert on public.time_entries
  for insert to authenticated
  with check (
    profile_id = (select auth.uid())
    and company_id = (select private.current_company_id())
    and (select private.can_operate(chantier_id))
    and ended_at is null
  );

create policy time_entries_update on public.time_entries
  for update to authenticated
  using (
    profile_id = (select auth.uid())
    or (select private.current_role()) = 'conducteur'
  )
  with check (
    (
      profile_id = (select auth.uid())
      or (select private.current_role()) = 'conducteur'
    )
    and company_id = (select private.current_company_id())
  );

create policy activities_select on public.activities
  for select to authenticated
  using (
    (select private.current_role()) in ('conducteur', 'compagnon')
    and (select private.can_read_chantier(chantier_id))
  );

create policy activities_insert on public.activities
  for insert to authenticated
  with check (
    (select private.can_operate(chantier_id))
    and (actor_id is null or actor_id = (select auth.uid()))
  );

-- ---------------------------------------------------------------------------
-- Storage. Path: {chantier_id}/{photo_id}.ext
-- Upsert needs select + insert + update.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chantier-photos',
  'chantier-photos',
  false,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
);

create policy chantier_photos_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'chantier-photos'
    and (select private.can_read_chantier(((storage.foldername(name))[1])::uuid))
  );

create policy chantier_photos_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'chantier-photos'
    and (select private.can_operate(((storage.foldername(name))[1])::uuid))
  );

create policy chantier_photos_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'chantier-photos'
    and (select private.can_operate(((storage.foldername(name))[1])::uuid))
  )
  with check (
    bucket_id = 'chantier-photos'
    and (select private.can_operate(((storage.foldername(name))[1])::uuid))
  );

create policy chantier_photos_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'chantier-photos'
    and (select private.current_role()) = 'conducteur'
    and (select private.can_read_chantier(((storage.foldername(name))[1])::uuid))
  );
