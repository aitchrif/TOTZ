create table public.totz_grown_gtd_applications (
  wallet text primary key check (wallet ~ '^0x[0-9a-f]{40}$' and wallet <> '0x0000000000000000000000000000000000000000'),
  x_handle text not null check (x_handle ~ '^[a-z0-9_]{1,15}$'),
  submitted_at timestamptz not null default now()
);

alter table public.totz_grown_gtd_applications enable row level security;
revoke all on public.totz_grown_gtd_applications from public, anon, authenticated;
grant select, insert on public.totz_grown_gtd_applications to service_role;

