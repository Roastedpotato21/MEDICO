create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role public.app_role not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.profiles
  add column if not exists full_name text,
  add column if not exists phone text,
  add column if not exists role public.app_role,
  add column if not exists created_at timestamptz not null default timezone('utc', now()),
  add column if not exists updated_at timestamptz not null default timezone('utc', now());

create table if not exists public.ambulances (
  id text primary key,
  name text not null,
  driver_name text not null,
  driver_user_id uuid references public.profiles(id) on delete set null,
  phone text not null,
  status public.ambulance_status not null default 'available',
  latitude double precision not null,
  longitude double precision not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint ambulances_latitude_check check (latitude between -90 and 90),
  constraint ambulances_longitude_check check (longitude between -180 and 180)
);

alter table public.ambulances
  add column if not exists driver_user_id uuid references public.profiles(id) on delete set null,
  add column if not exists phone text,
  add column if not exists status public.ambulance_status default 'available',
  add column if not exists latitude double precision,
  add column if not exists longitude double precision,
  add column if not exists created_at timestamptz not null default timezone('utc', now()),
  add column if not exists updated_at timestamptz not null default timezone('utc', now());

create table if not exists public.hospitals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  phone text not null,
  distance_km numeric(5, 1) not null,
  beds integer not null default 0,
  specialties text[] not null default '{}',
  latitude double precision not null,
  longitude double precision not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint hospitals_distance_check check (distance_km >= 0),
  constraint hospitals_beds_check check (beds >= 0),
  constraint hospitals_latitude_check check (latitude between -90 and 90),
  constraint hospitals_longitude_check check (longitude between -180 and 180)
);

alter table public.hospitals
  add column if not exists phone text,
  add column if not exists distance_km numeric(5, 1),
  add column if not exists beds integer default 0,
  add column if not exists specialties text[] default '{}',
  add column if not exists latitude double precision,
  add column if not exists longitude double precision,
  add column if not exists created_at timestamptz not null default timezone('utc', now()),
  add column if not exists updated_at timestamptz not null default timezone('utc', now());

create table if not exists public.emergency_requests (
  id text primary key,
  patient_name text not null,
  phone text not null,
  symptoms text not null,
  severity public.emergency_severity not null,
  status public.emergency_status not null default 'pending',
  latitude double precision not null,
  longitude double precision not null,
  address text not null,
  created_by uuid references public.profiles(id) on delete set null,
  assigned_ambulance_id text references public.ambulances(id) on delete set null,
  triage_reasoning text,
  triage_confidence numeric(5, 2),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint emergency_requests_latitude_check check (latitude between -90 and 90),
  constraint emergency_requests_longitude_check check (longitude between -180 and 180),
  constraint emergency_requests_confidence_check check (
    triage_confidence is null or (triage_confidence >= 0 and triage_confidence <= 100)
  )
);

alter table public.emergency_requests
  add column if not exists created_by uuid references public.profiles(id) on delete set null,
  add column if not exists assigned_ambulance_id text references public.ambulances(id) on delete set null,
  add column if not exists triage_reasoning text,
  add column if not exists triage_confidence numeric(5, 2),
  add column if not exists created_at timestamptz not null default timezone('utc', now()),
  add column if not exists updated_at timestamptz not null default timezone('utc', now());

create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  skill text not null,
  distance_km numeric(5, 1) not null default 0.5,
  status public.volunteer_status not null default 'active',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint volunteers_distance_check check (distance_km >= 0)
);

alter table public.volunteers
  add column if not exists user_id uuid references public.profiles(id) on delete set null,
  add column if not exists distance_km numeric(5, 1) default 0.5,
  add column if not exists status public.volunteer_status default 'active',
  add column if not exists created_at timestamptz not null default timezone('utc', now()),
  add column if not exists updated_at timestamptz not null default timezone('utc', now());
