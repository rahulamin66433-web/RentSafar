-- Run once in the Supabase SQL editor.
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security; -- no policies: not readable through the API

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create table public.vehicles (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) between 1 and 60),
  type text not null check (type in ('car','bike')),
  style text not null check (style in ('scooter','roadster','adventure','hatchback','suv','muv','offroad')),
  price integer not null check (price > 0),
  description text not null default '',
  featured boolean not null default false,
  available boolean not null default true,
  image_url text,
  sort_order integer not null default 1000
);

create table public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 8 and 20),
  vehicle text not null check (char_length(vehicle) <= 60),
  pickup_date date not null,
  return_date date not null check (return_date >= pickup_date),
  pickup_location text not null check (char_length(pickup_location) between 3 and 160),
  estimate integer not null check (estimate >= 0),
  status text not null default 'new' check (status in ('new','contacted','confirmed','closed'))
);

create table public.settings (id integer primary key check (id = 1), data jsonb not null default '{}');
insert into public.settings (id) values (1);

alter table public.vehicles enable row level security;
alter table public.enquiries enable row level security;
alter table public.settings enable row level security;

create policy "public reads vehicles" on public.vehicles for select using (true);
create policy "admin writes vehicles" on public.vehicles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads settings" on public.settings for select using (true);
create policy "admin writes settings" on public.settings for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "anyone sends enquiry" on public.enquiries for insert to anon, authenticated with check (status = 'new');
create policy "admin manages enquiries" on public.enquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('vehicle-images', 'vehicle-images', true, 3145728, array['image/jpeg','image/png','image/webp','image/avif']);
create policy "admin uploads vehicle images" on storage.objects for insert to authenticated
  with check (bucket_id = 'vehicle-images' and public.is_admin());

insert into public.vehicles (slug, name, type, style, price, description, featured, sort_order) values
  ('activa', 'Activa', 'bike', 'scooter', 499, 'A familiar, easy-to-ride automatic scooter for errands, college runs and short trips across Guwahati.', true, 1),
  ('fascino', 'Fascino', 'bike', 'scooter', 499, 'A stylish automatic scooter that suits relaxed city riding, market visits and quick hops between neighbourhoods.', false, 2),
  ('ntorq', 'Ntorq', 'bike', 'scooter', 699, 'A sporty-looking automatic scooter for riders who want something livelier for daily city travel.', false, 3),
  ('hunter', 'Hunter', 'bike', 'roadster', 999, 'A compact roadster for riders who want a proper geared motorcycle for city streets and day rides.', true, 4),
  ('scram-411', 'Scram 411', 'bike', 'adventure', 1199, 'A scrambler-style motorcycle for riders planning to mix city roads with rougher stretches outside town.', false, 5),
  ('scram-440', 'Scram 440', 'bike', 'adventure', 1199, 'A scrambler-style motorcycle suited to weekend rides and longer routes out of Guwahati.', false, 6),
  ('himalayan-450', 'Himalayan 450', 'bike', 'adventure', 1399, 'An adventure motorcycle chosen by riders planning hill routes and longer tours from Guwahati.', true, 7),
  ('alto-800', 'Alto 800', 'car', 'hatchback', 999, 'Our lowest-priced car: a small hatchback that is simple to park and well suited to city errands.', false, 8),
  ('alto-k10', 'Alto K10', 'car', 'hatchback', 1099, 'A compact hatchback for budget-conscious solo travellers and couples getting around Guwahati.', false, 9),
  ('wagonr', 'WagonR', 'car', 'hatchback', 1299, 'A tall-bodied hatchback that is easy to get in and out of, handy for family errands and airport runs.', false, 10),
  ('i10', 'i10', 'car', 'hatchback', 1399, 'A neat city hatchback that is comfortable in traffic and easy to manoeuvre in tight lanes.', false, 11),
  ('tiago', 'Tiago', 'car', 'hatchback', 1499, 'A solid-feeling hatchback for daily commutes and relaxed drives around Guwahati.', false, 12),
  ('swift', 'Swift', 'car', 'hatchback', 1499, 'A popular sporty hatchback for city driving and day trips with friends.', true, 13),
  ('baleno', 'Baleno', 'car', 'hatchback', 1599, 'A roomier premium hatchback for travellers who want extra comfort on longer drives.', false, 14),
  ('i20', 'i20', 'car', 'hatchback', 1799, 'A premium hatchback with a smart design, a good fit for work visits and weekend outings.', false, 15),
  ('fronx', 'Fronx', 'car', 'suv', 1999, 'A compact crossover that combines easy city driving with a raised, SUV-like stance.', false, 16),
  ('brezza', 'Brezza', 'car', 'suv', 2199, 'A compact SUV for families who want a higher seating position and space for weekend bags.', false, 17),
  ('nexon', 'Nexon', 'car', 'suv', 1299, 'A compact SUV with a bold shape, suited to both city use and highway drives.', false, 18),
  ('venue', 'Venue', 'car', 'suv', 1299, 'A compact SUV that is easy to handle in town while still offering an elevated view of the road.', false, 19),
  ('creta', 'Creta', 'car', 'suv', 1399, 'A mid-size SUV for comfortable family travel and longer journeys from Guwahati.', true, 20),
  ('scorpio', 'Scorpio', 'car', 'suv', 3299, 'A large, rugged SUV for group travel and routes where you want a commanding driving position.', false, 21),
  ('scorpio-n', 'Scorpio N', 'car', 'suv', 3499, 'A large SUV for group road trips and longer drives across Assam and neighbouring states.', false, 22),
  ('innova', 'Innova', 'car', 'muv', 3499, 'A spacious MUV often chosen for family functions, group tours and airport transfers with luggage.', false, 23),
  ('thar', 'Thar', 'car', 'offroad', 3499, 'An off-road styled SUV for travellers who want their drive to be part of the trip.', true, 24);

-- After creating your user under Authentication > Users, make it an admin:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
