insert into public.ambulances (id, name, driver_name, phone, status, latitude, longitude)
values
  ('AMB-001', 'Unit Alpha', 'Rajesh Kumar', '+91-9876543210', 'available', 28.6100, 77.2050),
  ('AMB-002', 'Unit Bravo', 'Priya Singh', '+91-9876543211', 'available', 28.6180, 77.2120),
  ('AMB-003', 'Unit Charlie', 'Amit Patel', '+91-9876543212', 'busy', 28.6250, 77.2000)
on conflict (id) do update
set
  name = excluded.name,
  driver_name = excluded.driver_name,
  phone = excluded.phone,
  status = excluded.status,
  latitude = excluded.latitude,
  longitude = excluded.longitude;

insert into public.hospitals (name, address, phone, distance_km, beds, specialties, latitude, longitude)
values
  ('City General Hospital', '123 Medical Ave', '+1-555-0101', 2.3, 45, array['Emergency', 'Cardiology', 'Trauma'], 28.6139, 77.2090),
  ('St. Mary''s Medical Center', '456 Health Blvd', '+1-555-0102', 3.8, 32, array['Neurology', 'Orthopedics', 'Emergency'], 28.6200, 77.2150),
  ('Metro Emergency Hospital', '789 Care Street', '+1-555-0103', 5.1, 28, array['Burns', 'Pediatrics', 'Emergency'], 28.6050, 77.2200),
  ('Apollo Trauma Center', '321 Rescue Rd', '+1-555-0104', 6.7, 60, array['Trauma', 'Surgery', 'ICU'], 28.6300, 77.1950)
on conflict do nothing;

insert into public.volunteers (name, skill, distance_km, status)
values
  ('Dr. Anita Sharma', 'Doctor', 0.5, 'active'),
  ('Vikram Mehta', 'First Responder', 1.2, 'active'),
  ('Sneha Gupta', 'Nurse', 2.0, 'notified'),
  ('Rahul Verma', 'CPR Certified', 3.1, 'active')
on conflict do nothing;
