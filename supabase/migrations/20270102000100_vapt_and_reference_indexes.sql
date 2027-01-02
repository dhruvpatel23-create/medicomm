-- Additive performance & VAPT indexes for core normalized tables and reference lookups.
-- Safe to run repeatedly with IF NOT EXISTS.

-- User lookup & leaderboard ranking indexes
create index if not exists medicomm_users_email_lower_idx
  on public.medicomm_users (app_key, lower(email));

create index if not exists medicomm_users_rating_idx
  on public.medicomm_users (app_key, ((data->>'rating')::integer) desc);

create index if not exists medicomm_users_state_college_idx
  on public.medicomm_users (app_key, (data->>'medicalState'), (data->>'medicalCollege'));

-- Session expiry cleanup & lookup index
create index if not exists medicomm_sessions_user_exp_idx
  on public.medicomm_sessions (app_key, user_id, expires_at desc);

-- Payment order lookup & status filtering
create index if not exists medicomm_payment_orders_user_status_idx
  on public.medicomm_payment_orders (app_key, user_id, status, created_at desc);

-- Practice results (analytics, progress, anti-N+1 lookups)
create index if not exists medicomm_practice_results_user_q_idx
  on public.medicomm_practice_results (app_key, user_id, question_id, answered_at desc);

-- Reference locations (countries, states, cities) if stored in normalized tables
create table if not exists public.medicomm_reference_locations (
  app_key text not null default 'medicomm',
  kind text not null, -- 'country' | 'state' | 'city'
  country_code text not null default 'IN',
  state_name text not null default '',
  name text not null,
  created_at timestamptz not null default now(),
  primary key (app_key, kind, country_code, state_name, name)
);

create index if not exists medicomm_ref_loc_lookup_idx
  on public.medicomm_reference_locations (app_key, kind, country_code, lower(state_name), lower(name));
