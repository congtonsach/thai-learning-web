create table if not exists public.users (
  id bigserial primary key,
  name text not null,
  email text not null unique,
  password_hash text,
  provider text not null default 'email',
  membership text not null default 'free' check (membership in ('free', 'vip')),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_users_email on public.users(email);
