-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Modules: engagement (feed/notifications) + support. Isolated; events via outbox.
create table public.content_posts (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('lecture','health_tip','quiz','safety_guide','promotion')),
  title text not null, body text, media_path text, youtube_id text,
  author_user_id uuid references public.users(id),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz, expires_at timestamptz,
  created_at timestamptz not null default now());
create index content_published_idx on public.content_posts(published_at desc) where status = 'published';

create table public.notification_templates (
  id uuid primary key default gen_random_uuid(), code text not null, channel text not null
    check (channel in ('push','whatsapp','sms','email')), language text not null default 'en',
  body text not null, provider_template_id text, unique (code, channel, language));

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id),
  channel text not null check (channel in ('push','whatsapp','sms','email')),
  template_code text, payload jsonb not null default '{}'::jsonb,  -- ids only, no PHI, no signed URLs
  status text not null default 'queued' check (status in ('queued','sent','delivered','failed','read')),
  provider_message_id text, sent_at timestamptz, read_at timestamptz,
  created_at timestamptz not null default now());
create index notifications_user_idx on public.notifications(user_id, created_at desc);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  subject text not null, status text not null default 'open'
    check (status in ('open','in_progress','resolved','closed')),
  assigned_staff_id uuid references public.staff_members(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_user_id uuid not null references public.users(id),
  body text not null, is_internal boolean not null default false,  -- internal notes never patient-visible
  created_at timestamptz not null default now());
create index support_msgs_idx on public.support_messages(ticket_id, created_at);
