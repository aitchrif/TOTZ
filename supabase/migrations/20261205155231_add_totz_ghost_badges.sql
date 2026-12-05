create table public.totz_ghost_badges (
  wallet text primary key check (wallet ~ '^0x[0-9a-f]{40}$' and wallet <> '0x0000000000000000000000000000000000000000'),
  token_id integer not null check (token_id between 1 and 4000),
  earned_at timestamptz not null default now()
);

alter table public.totz_ghost_badges enable row level security;
revoke all on public.totz_ghost_badges from public, anon, authenticated, service_role;
grant select, insert on public.totz_ghost_badges to service_role;
