-- Run this once in Supabase: SQL Editor > New query > paste > Run.

-- 1) Create the table that stores guestbook messages.
create table if not exists public.messages (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 100),
  message     text not null check (char_length(message) between 1 and 1000),
  created_at  timestamptz not null default now()
);

-- 2) Turn on Row Level Security (RLS). With RLS on, nobody can
--    do anything to the table unless a policy below allows it.
alter table public.messages enable row level security;

-- 3) Anyone (even visitors who are not logged in) may READ messages.
drop policy if exists "Anyone can read messages" on public.messages;
create policy "Anyone can read messages"
  on public.messages for select
  to anon, authenticated
  using (true);

-- 4) Anyone may ADD a message.
drop policy if exists "Anyone can add messages" on public.messages;
create policy "Anyone can add messages"
  on public.messages for insert
  to anon, authenticated
  with check (true);

-- There are no update or delete policies, so visitors cannot
-- edit or delete messages. You can still manage them yourself
-- in the Supabase Table Editor.
