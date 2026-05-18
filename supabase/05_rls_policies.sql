alter table public.profiles enable row level security;
alter table public.ambulances enable row level security;
alter table public.hospitals enable row level security;
alter table public.emergency_requests enable row level security;
alter table public.volunteers enable row level security;

drop policy if exists "profiles select own" on public.profiles;
create policy "profiles select own"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_dispatcher());

drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own"
on public.profiles
for insert
to authenticated
with check (id = auth.uid());

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own"
on public.profiles
for update
to authenticated
using (id = auth.uid() or public.is_dispatcher())
with check (id = auth.uid() or public.is_dispatcher());

drop policy if exists "public read ambulances" on public.ambulances;
create policy "public read ambulances"
on public.ambulances
for select
to anon, authenticated
using (true);

drop policy if exists "dispatchers manage ambulances" on public.ambulances;
create policy "dispatchers manage ambulances"
on public.ambulances
for all
to authenticated
using (public.is_dispatcher())
with check (public.is_dispatcher());

drop policy if exists "drivers update own ambulance" on public.ambulances;
create policy "drivers update own ambulance"
on public.ambulances
for update
to authenticated
using (driver_user_id = auth.uid())
with check (driver_user_id = auth.uid());

drop policy if exists "public read hospitals" on public.hospitals;
create policy "public read hospitals"
on public.hospitals
for select
to anon, authenticated
using (true);

drop policy if exists "dispatchers manage hospitals" on public.hospitals;
create policy "dispatchers manage hospitals"
on public.hospitals
for all
to authenticated
using (public.is_dispatcher())
with check (public.is_dispatcher());

drop policy if exists "public read emergencies" on public.emergency_requests;
create policy "public read emergencies"
on public.emergency_requests
for select
to anon, authenticated
using (
  auth.role() = 'anon'
  or public.is_dispatcher()
  or created_by = auth.uid()
  or public.driver_owns_ambulance(assigned_ambulance_id)
);

drop policy if exists "public create emergencies" on public.emergency_requests;
create policy "public create emergencies"
on public.emergency_requests
for insert
to anon, authenticated
with check (
  status in ('pending', 'dispatched')
  and (
    auth.role() = 'anon'
    or created_by = auth.uid()
    or public.is_dispatcher()
  )
);

drop policy if exists "dispatchers update emergencies" on public.emergency_requests;
create policy "dispatchers update emergencies"
on public.emergency_requests
for update
to authenticated
using (public.is_dispatcher())
with check (public.is_dispatcher());

drop policy if exists "drivers update assigned emergencies" on public.emergency_requests;
create policy "drivers update assigned emergencies"
on public.emergency_requests
for update
to authenticated
using (public.driver_owns_ambulance(assigned_ambulance_id))
with check (public.driver_owns_ambulance(assigned_ambulance_id));

drop policy if exists "public read volunteers" on public.volunteers;
create policy "public read volunteers"
on public.volunteers
for select
to anon, authenticated
using (true);

drop policy if exists "public insert volunteers" on public.volunteers;
create policy "public insert volunteers"
on public.volunteers
for insert
to anon, authenticated
with check (
  auth.role() = 'anon'
  or user_id = auth.uid()
  or public.is_dispatcher()
);

drop policy if exists "dispatchers update volunteers" on public.volunteers;
create policy "dispatchers update volunteers"
on public.volunteers
for update
to authenticated
using (public.is_dispatcher())
with check (public.is_dispatcher());
