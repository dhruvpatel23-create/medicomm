create table if not exists public.app_state (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  revision bigint not null default 0,
  updated_at timestamptz not null default now()
);

-- Safe additive migration for existing installations. Stop old API instances
-- before deploying revision-aware writers; old binaries bypass this guard.
alter table public.app_state add column if not exists revision bigint not null default 0;

alter table public.app_state enable row level security;

drop policy if exists "service role manages app state" on public.app_state;

create policy "service role manages app state"
on public.app_state
for all
to service_role
using (true)
with check (true);

-- Learner uploads are served through the authenticated Node API.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('medicomm-uploads', 'medicomm-uploads', false, 5242880,
        array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do nothing;

-- Synced from supabase/migrations/20261019000100_notepad_rows.sql for fresh setups.
create table if not exists public.notepad_drafts (
  namespace text not null,
  user_id text not null,
  draft_id text not null,
  draft jsonb not null check (octet_length(draft::text) <= 3145728),
  revision bigint not null check (revision > 0),
  updated_at timestamptz not null default now(),
  primary key (namespace, user_id, draft_id)
);
create table if not exists public.notepad_reviews (
  namespace text not null,
  user_id text not null,
  id text not null,
  question_id text not null,
  submitted_at timestamptz not null,
  review jsonb not null,
  primary key (namespace, user_id, id)
);
create index if not exists notepad_reviews_user_date on public.notepad_reviews(namespace, user_id, submitted_at desc, id desc);
create index if not exists notepad_reviews_question on public.notepad_reviews(namespace, user_id, question_id, submitted_at desc);
create index if not exists notepad_reviews_images on public.notepad_reviews using gin ((review->'answerPages') jsonb_path_ops);
alter table public.notepad_drafts enable row level security;
alter table public.notepad_reviews enable row level security;
revoke all on public.notepad_drafts, public.notepad_reviews from anon, authenticated;
grant all on public.notepad_drafts, public.notepad_reviews to service_role;

create or replace view public.notepad_review_summaries with (security_invoker = true) as
select distinct on (namespace, user_id, question_id) namespace, user_id, question_id, id, submitted_at,
  count(*) over (partition by namespace, user_id, question_id) as attempt_count,
  jsonb_build_object('id', id, 'questionId', question_id, 'submittedAt', submitted_at, 'score', review->'score') as review
from public.notepad_reviews
order by namespace, user_id, question_id, submitted_at desc, id desc;
revoke all on public.notepad_review_summaries from anon, authenticated;
grant select on public.notepad_review_summaries to service_role;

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
alter table public.medicomm_mass_test_question_sets enable row level security;
alter table public.medicomm_mass_test_participants enable row level security;
revoke all on public.medicomm_mass_test_question_sets, public.medicomm_mass_test_participants from public, anon, authenticated;
grant all on public.medicomm_mass_test_question_sets, public.medicomm_mass_test_participants to service_role;
