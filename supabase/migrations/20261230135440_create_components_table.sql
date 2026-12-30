create table public.components (
  id integer primary key,
  component text not null unique,
  category text not null,
  what_it_does text not null,
  what_to_check text not null,
  esp32_iot_use text not null
);
alter table public.components enable row level security;
create policy "Public read access" on public.components for select to anon, authenticated using (true);
revoke all on public.components from anon, authenticated;
grant select on public.components to anon, authenticated;
