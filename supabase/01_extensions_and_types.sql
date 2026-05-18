create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('dispatcher', 'driver', 'volunteer');
  end if;

  if not exists (select 1 from pg_type where typname = 'ambulance_status') then
    create type public.ambulance_status as enum ('available', 'dispatched', 'en-route', 'busy');
  end if;

  if not exists (select 1 from pg_type where typname = 'emergency_severity') then
    create type public.emergency_severity as enum ('high', 'medium', 'low');
  end if;

  if not exists (select 1 from pg_type where typname = 'emergency_status') then
    create type public.emergency_status as enum ('pending', 'dispatched', 'en-route', 'arrived', 'resolved', 'rejected');
  end if;

  if not exists (select 1 from pg_type where typname = 'volunteer_status') then
    create type public.volunteer_status as enum ('active', 'notified');
  end if;
end $$;
