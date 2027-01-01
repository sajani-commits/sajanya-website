create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  phone text,
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at on contact_messages (created_at desc);

create table if not exists rate_limits (
  key text primary key,
  hits integer not null,
  resets_at timestamptz not null
);

-- Only the server connects to these tables. With row level security on and no
-- policies, a public database role can never read them, even by mistake.
alter table contact_messages enable row level security;
alter table rate_limits enable row level security;
