create table if not exists public.survey_responses (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role text not null,
  company_size text not null,
  country text not null,
  drawing_frequency text not null,
  drawing_formats text[] not null,
  monthly_hours text not null,
  challenges text[] not null,
  software text[] not null,
  value_score smallint not null check (value_score between 1 and 5),
  early_access text not null,
  email text,
  comments text,
  consent_to_contact boolean not null default false
);

alter table public.survey_responses enable row level security;

-- Anonymous visitors may submit responses but cannot read, update or delete them.
create policy "Allow anonymous survey submissions"
on public.survey_responses
for insert
to anon
with check (
  value_score between 1 and 5
  and char_length(country) between 1 and 100
  and (email is null or char_length(email) <= 320)
  and (comments is null or char_length(comments) <= 1500)
);

-- Do not add a public SELECT policy. View responses through the Supabase dashboard
-- or a future authenticated admin dashboard.
