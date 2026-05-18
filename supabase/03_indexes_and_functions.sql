create index if not exists emergency_requests_status_idx on public.emergency_requests(status);
create index if not exists emergency_requests_created_at_idx on public.emergency_requests(created_at desc);
create index if not exists emergency_requests_assigned_ambulance_idx on public.emergency_requests(assigned_ambulance_id);
create index if not exists ambulances_status_idx on public.ambulances(status);
create index if not exists hospitals_distance_idx on public.hospitals(distance_km);
create index if not exists volunteers_status_idx on public.volunteers(status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.current_app_role()
returns public.app_role
language sql
stable
as $$
  select role
  from public.profiles
  where id = auth.uid()
$$;

create or replace function public.is_dispatcher()
returns boolean
language sql
stable
as $$
  select coalesce(public.current_app_role() = 'dispatcher', false)
$$;

create or replace function public.is_driver()
returns boolean
language sql
stable
as $$
  select coalesce(public.current_app_role() = 'driver', false)
$$;

create or replace function public.driver_owns_ambulance(ambulance_id text)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.ambulances
    where id = ambulance_id
      and driver_user_id = auth.uid()
  )
$$;
