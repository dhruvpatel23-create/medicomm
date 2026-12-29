-- Additive normalized core tables to replace the single-row app_state JSONB bottleneck.
-- Safe to apply alongside existing app_state; migrate writers/readers incrementally.
begin;

create table if not exists public.medicomm_users (
  app_key text not null default 'medicomm',
  id text not null,
  email text not null,
  username text not null,
  name text not null,
  medical_college text,
  mbbs_batch integer,
  rating integer not null default 1200,
  streak integer not null default 1,
  profile_image_path text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (app_key, id),
  unique (app_key, email),
  unique (app_key, username)
);

create table if not exists public.medicomm_sessions (
  app_key text not null default 'medicomm',
  token_hash text not null,
  user_id text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  primary key (app_key, token_hash)
);
create index if not exists medicomm_sessions_user_idx on public.medicomm_sessions (app_key, user_id, expires_at desc);

create table if not exists public.medicomm_practice_attempts (
  app_key text not null default 'medicomm',
  id text not null,
  user_id text not null,
  mode text not null,
  subject_id text not null,
  question_id text not null,
  is_correct boolean not null,
  created_at timestamptz not null default now(),
  payload jsonb not null default '{}'::jsonb,
  primary key (app_key, id)
);
create index if not exists medicomm_attempts_user_idx on public.medicomm_practice_attempts (app_key, user_id, created_at desc);

create table if not exists public.medicomm_duels (
  app_key text not null default 'medicomm',
  id text not null,
  type text not null,
  status text not null,
  player_ids text[] not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (app_key, id)
);
create index if not exists medicomm_duels_status_idx on public.medicomm_duels (app_key, status, updated_at desc);

create table if not exists public.medicomm_direct_messages (
  app_key text not null default 'medicomm',
  conversation_id text not null,
  id text not null,
  sender_id text not null,
  body text not null,
  created_at timestamptz not null default now(),
  payload jsonb not null default '{}'::jsonb,
  primary key (app_key, conversation_id, id)
);
create index if not exists medicomm_dm_conv_idx on public.medicomm_direct_messages (app_key, conversation_id, created_at desc);

create table if not exists public.medicomm_communities (
  app_key text not null default 'medicomm',
  id text not null,
  name text not null,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  primary key (app_key, id)
);

create table if not exists public.medicomm_community_messages (
  app_key text not null default 'medicomm',
  community_id text not null,
  id text not null,
  user_id text not null,
  parent_message_id text,
  image_path text,
  created_at timestamptz not null default now(),
  payload jsonb not null default '{}'::jsonb,
  primary key (app_key, community_id, id)
);
create index if not exists medicomm_comm_msg_idx on public.medicomm_community_messages (app_key, community_id, created_at desc);

create table if not exists public.medicomm_ai_jobs (
  app_key text not null default 'medicomm',
  id text not null,
  user_id text not null,
  job_type text not null,
  status text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (app_key, id)
);
create index if not exists medicomm_ai_jobs_user_idx on public.medicomm_ai_jobs (app_key, user_id, created_at desc);

create table if not exists public.medicomm_mass_test_question_sets (
  app_key text not null default 'medicomm',
  id text not null,
  questions jsonb not null,
  created_at timestamptz not null default now(),
  primary key (app_key, id)
);

create table if not exists public.medicomm_mass_test_participants (
  app_key text not null default 'medicomm',
  participant_key text not null,
  event_key text not null,
  user_id text not null,
  ranking jsonb,
  data jsonb not null,
  revision bigint not null default 1,
  updated_at timestamptz not null default now(),
  primary key (app_key, participant_key)
);
create index if not exists medicomm_mass_test_event_idx
  on public.medicomm_mass_test_participants (app_key, event_key) where ranking is not null;

alter table public.medicomm_users enable row level security;
alter table public.medicomm_sessions enable row level security;
alter table public.medicomm_practice_attempts enable row level security;
alter table public.medicomm_duels enable row level security;
alter table public.medicomm_direct_messages enable row level security;
alter table public.medicomm_communities enable row level security;
alter table public.medicomm_community_messages enable row level security;
alter table public.medicomm_ai_jobs enable row level security;
alter table public.medicomm_mass_test_question_sets enable row level security;
alter table public.medicomm_mass_test_participants enable row level security;

revoke all on public.medicomm_users, public.medicomm_sessions, public.medicomm_practice_attempts,
  public.medicomm_duels, public.medicomm_direct_messages, public.medicomm_communities,
  public.medicomm_community_messages, public.medicomm_ai_jobs,
  public.medicomm_mass_test_question_sets, public.medicomm_mass_test_participants from public, anon, authenticated;
grant all on public.medicomm_users, public.medicomm_sessions, public.medicomm_practice_attempts,
  public.medicomm_duels, public.medicomm_direct_messages, public.medicomm_communities,
  public.medicomm_community_messages, public.medicomm_ai_jobs,
  public.medicomm_mass_test_question_sets, public.medicomm_mass_test_participants to service_role;

commit;
notify pgrst, 'reload schema';
