drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

drop trigger if exists set_ambulances_updated_at on public.ambulances;
create trigger set_ambulances_updated_at
before update on public.ambulances
for each row
execute function public.set_updated_at();

drop trigger if exists set_hospitals_updated_at on public.hospitals;
create trigger set_hospitals_updated_at
before update on public.hospitals
for each row
execute function public.set_updated_at();

drop trigger if exists set_emergency_requests_updated_at on public.emergency_requests;
create trigger set_emergency_requests_updated_at
before update on public.emergency_requests
for each row
execute function public.set_updated_at();

drop trigger if exists set_volunteers_updated_at on public.volunteers;
create trigger set_volunteers_updated_at
before update on public.volunteers
for each row
execute function public.set_updated_at();
