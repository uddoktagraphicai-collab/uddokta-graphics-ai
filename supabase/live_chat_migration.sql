-- Live Chat tables for Landing Page & Admin Inbox
create table if not exists public.live_chats (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null check (phone ~ '^01[3-9][0-9]{8}$'),
  status text not null default 'open' check (status in ('open', 'closed')),
  unread_admin int not null default 0,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create index if not exists idx_live_chats_phone on public.live_chats (phone, last_message_at desc);
create index if not exists idx_live_chats_last_msg on public.live_chats (last_message_at desc);

create table if not exists public.live_chat_messages (
  id bigserial primary key,
  chat_id uuid not null references public.live_chats(id) on delete cascade,
  sender text not null check (sender in ('user', 'admin')),
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_live_chat_messages_chat on public.live_chat_messages (chat_id, created_at asc);

alter table public.live_chats enable row level security;
alter table public.live_chat_messages enable row level security;
