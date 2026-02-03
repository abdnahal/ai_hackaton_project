-- Run this in your Supabase SQL Editor

create table public.profiles (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text,
  full_name text,
  target_role text,
  experience_level text,
  resume_text text,
  roadmap_data jsonb,
  resume_analysis text
);

-- Turn on Row Level Security (optional for now, but good practice)
alter table public.profiles enable row level security;

-- Allow public access for this MVP (since we might not have full auth set up yet)
create policy "Public profiles access"
on public.profiles
for all
to anon
using (true)
with check (true);
