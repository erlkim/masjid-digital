-- Masjid Digital Vercel - Supabase PostgreSQL schema FINAL
-- Khusus Masjid Nurussuhudin - Kab. Blitar, Jawa Timur
-- Jalankan di Supabase SQL Editor dengan tombol Run, bukan Analyze/Explain.
-- Aman dijalankan berkali-kali.

create extension if not exists "pgcrypto";

-- =========================================================
-- Supabase Storage bucket untuk media admin
-- =========================================================

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'masjid-media',
  'masjid-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public read masjid-media" on storage.objects;
create policy "public read masjid-media"
on storage.objects
for select
using (bucket_id = 'masjid-media');

-- =========================================================
-- Core tables
-- =========================================================

create table if not exists public.mosque_profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text,
  description text,
  address text,
  city text,
  phone text,
  whatsapp text,
  email text,
  map_url text,
  logo_url text,
  hero_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  target_url text default '#',
  position int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prayer_settings (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'fallback',
  province text,
  city text,
  latitude numeric,
  longitude numeric,
  manual_times jsonb not null default '{}'::jsonb,
  is_manual_override boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fasting_schedules (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'ramadhan',
  hijri_year text,
  gregorian_year text,
  province text,
  city text,
  ramadhan_day int,
  hijri_date text,
  gregorian_date date,
  imsak text,
  subuh text,
  dzuhur text,
  ashar text,
  maghrib text,
  isya text,
  source text not null default 'manual',
  is_manual_override boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  speaker text,
  event_date text,
  event_time text,
  location text,
  category text,
  poster_url text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  published_date text,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_url text,
  published_date text,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references public.gallery_albums(id) on delete set null,
  title text,
  image_url text not null,
  alt_text text,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mosque_officials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text,
  phone text,
  email text,
  photo_url text,
  bio text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.donation_accounts (
  id uuid primary key default gen_random_uuid(),
  bank_name text not null,
  account_number text,
  account_holder text,
  qris_url text,
  category text not null default 'Infaq Masjid',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.donation_confirmations (
  id uuid primary key default gen_random_uuid(),
  donor_name text,
  donor_phone text,
  category text,
  amount numeric not null default 0,
  payment_method text,
  proof_url text,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mosque_programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  category text,
  image_url text,
  target_amount numeric not null default 0,
  collected_amount numeric not null default 0,
  status text not null default 'active',
  position int not null default 0,
  position_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.duty_schedules (
  id uuid primary key default gen_random_uuid(),
  title text,
  schedule_date date,
  duty_date date,
  day_label text,
  prayer text,
  prayer_name text,
  imam text,
  imam_name text,
  muadzin text,
  muadzin_name text,
  khatib text,
  khatib_name text,
  bilal text,
  bilal_name text,
  location text,
  note text,
  notes text,
  status text not null default 'active',
  position int not null default 0,
  position_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


create table if not exists public.islamic_books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  author text,
  category text,
  description text,
  summary_id text,
  source_label text,
  license_note text,
  teacher_note text,
  language text,
  level text,
  cover_url text,
  file_url text,
  external_url text,
  status text not null default 'published',
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.finance_reports (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('Pemasukan', 'Pengeluaran')),
  title text not null,
  amount numeric not null default 0,
  description text,
  transaction_date date,
  proof_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- =========================================================
-- Compatibility ALTERs for existing databases
-- =========================================================

alter table public.banners add column if not exists description text;
alter table public.banners add column if not exists image_url text;
alter table public.banners add column if not exists target_url text default '#';
alter table public.banners add column if not exists position int not null default 0;
alter table public.banners add column if not exists is_active boolean not null default true;
alter table public.banners add column if not exists created_at timestamptz not null default now();
alter table public.banners add column if not exists updated_at timestamptz not null default now();

alter table public.mosque_programs add column if not exists image_url text;
alter table public.mosque_programs add column if not exists target_amount numeric not null default 0;
alter table public.mosque_programs add column if not exists collected_amount numeric not null default 0;
alter table public.mosque_programs add column if not exists status text not null default 'active';
alter table public.mosque_programs add column if not exists position int not null default 0;
alter table public.mosque_programs add column if not exists position_order int not null default 0;
alter table public.mosque_programs add column if not exists created_at timestamptz not null default now();
alter table public.mosque_programs add column if not exists updated_at timestamptz not null default now();

alter table public.duty_schedules add column if not exists title text;
alter table public.duty_schedules add column if not exists schedule_date date;
alter table public.duty_schedules add column if not exists duty_date date;
alter table public.duty_schedules add column if not exists day_label text;
alter table public.duty_schedules add column if not exists prayer text;
alter table public.duty_schedules add column if not exists prayer_name text;
alter table public.duty_schedules add column if not exists imam text;
alter table public.duty_schedules add column if not exists imam_name text;
alter table public.duty_schedules add column if not exists muadzin text;
alter table public.duty_schedules add column if not exists muadzin_name text;
alter table public.duty_schedules add column if not exists khatib text;
alter table public.duty_schedules add column if not exists khatib_name text;
alter table public.duty_schedules add column if not exists bilal text;
alter table public.duty_schedules add column if not exists bilal_name text;
alter table public.duty_schedules add column if not exists location text;
alter table public.duty_schedules add column if not exists note text;
alter table public.duty_schedules add column if not exists notes text;
alter table public.duty_schedules add column if not exists status text not null default 'active';
alter table public.duty_schedules add column if not exists position int not null default 0;
alter table public.duty_schedules add column if not exists position_order int not null default 0;
alter table public.duty_schedules add column if not exists created_at timestamptz not null default now();
alter table public.duty_schedules add column if not exists updated_at timestamptz not null default now();

update public.mosque_programs
set
  position = coalesce(position, position_order, 0),
  position_order = coalesce(position_order, position, 0),
  status = coalesce(status, 'active'),
  updated_at = now();

update public.duty_schedules
set
  title = coalesce(title, 'Jadwal Petugas'),
  schedule_date = coalesce(schedule_date, duty_date, current_date),
  duty_date = coalesce(duty_date, schedule_date, current_date),
  day_label = coalesce(day_label, 'Jumat'),
  prayer = coalesce(prayer, prayer_name, 'Sholat Jumat'),
  prayer_name = coalesce(prayer_name, prayer, 'Sholat Jumat'),
  imam = coalesce(imam, imam_name),
  imam_name = coalesce(imam_name, imam),
  muadzin = coalesce(muadzin, muadzin_name),
  muadzin_name = coalesce(muadzin_name, muadzin),
  khatib = coalesce(khatib, khatib_name),
  khatib_name = coalesce(khatib_name, khatib),
  bilal = coalesce(bilal, bilal_name),
  bilal_name = coalesce(bilal_name, bilal),
  location = coalesce(location, 'Masjid Nurussuhudin'),
  note = coalesce(note, notes),
  notes = coalesce(notes, note),
  status = coalesce(status, 'active'),
  position = coalesce(position, position_order, 0),
  position_order = coalesce(position_order, position, 0),
  updated_at = now();


alter table public.islamic_books add column if not exists author text;
alter table public.islamic_books add column if not exists category text;
alter table public.islamic_books add column if not exists description text;
alter table public.islamic_books add column if not exists summary_id text;
alter table public.islamic_books add column if not exists source_label text;
alter table public.islamic_books add column if not exists license_note text;
alter table public.islamic_books add column if not exists teacher_note text;
alter table public.islamic_books add column if not exists language text;
alter table public.islamic_books add column if not exists level text;
alter table public.islamic_books add column if not exists cover_url text;
alter table public.islamic_books add column if not exists file_url text;
alter table public.islamic_books add column if not exists external_url text;
alter table public.islamic_books add column if not exists status text not null default 'published';
alter table public.islamic_books add column if not exists position int not null default 0;
alter table public.islamic_books add column if not exists created_at timestamptz not null default now();
alter table public.islamic_books add column if not exists updated_at timestamptz not null default now();

-- =========================================================
-- Indexes
-- =========================================================

create index if not exists events_slug_idx on public.events(slug);
create index if not exists announcements_slug_idx on public.announcements(slug);
create index if not exists articles_slug_idx on public.articles(slug);
create index if not exists finance_reports_date_idx on public.finance_reports(transaction_date desc);
create index if not exists mosque_officials_sort_idx on public.mosque_officials(is_active, sort_order, created_at);
create index if not exists fasting_schedules_lookup_idx on public.fasting_schedules(type, hijri_year, province, city, ramadhan_day);
create index if not exists mosque_programs_status_idx on public.mosque_programs(status, position, created_at);
create index if not exists duty_schedules_status_date_idx on public.duty_schedules(status, schedule_date, created_at);
create index if not exists islamic_books_slug_idx on public.islamic_books(slug);
create index if not exists islamic_books_status_position_idx on public.islamic_books(status, position, created_at);

-- =========================================================
-- RLS security baseline
-- =========================================================

alter table public.mosque_profile enable row level security;
alter table public.banners enable row level security;
alter table public.prayer_settings enable row level security;
alter table public.fasting_schedules enable row level security;
alter table public.events enable row level security;
alter table public.announcements enable row level security;
alter table public.articles enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_images enable row level security;
alter table public.mosque_officials enable row level security;
alter table public.donation_accounts enable row level security;
alter table public.donation_confirmations enable row level security;
alter table public.mosque_programs enable row level security;
alter table public.duty_schedules enable row level security;
alter table public.islamic_books enable row level security;
alter table public.finance_reports enable row level security;
alter table public.contact_messages enable row level security;
alter table public.settings enable row level security;

drop policy if exists "public read mosque_profile" on public.mosque_profile;
create policy "public read mosque_profile" on public.mosque_profile for select using (true);

drop policy if exists "public read active banners" on public.banners;
create policy "public read active banners" on public.banners for select using (is_active = true);

drop policy if exists "public read prayer_settings" on public.prayer_settings;
create policy "public read prayer_settings" on public.prayer_settings for select using (true);

drop policy if exists "public read fasting_schedules" on public.fasting_schedules;
create policy "public read fasting_schedules" on public.fasting_schedules for select using (true);

drop policy if exists "public read active events" on public.events;
create policy "public read active events" on public.events for select using (status = 'active');

drop policy if exists "public read published announcements" on public.announcements;
create policy "public read published announcements" on public.announcements for select using (status = 'published');

drop policy if exists "public read published articles" on public.articles;
create policy "public read published articles" on public.articles for select using (status = 'published');

drop policy if exists "public read gallery_albums" on public.gallery_albums;
create policy "public read gallery_albums" on public.gallery_albums for select using (true);

drop policy if exists "public read gallery_images" on public.gallery_images;
create policy "public read gallery_images" on public.gallery_images for select using (true);

drop policy if exists "public read active mosque_officials" on public.mosque_officials;
create policy "public read active mosque_officials" on public.mosque_officials for select using (is_active = true);

drop policy if exists "public read active donation_accounts" on public.donation_accounts;
create policy "public read active donation_accounts" on public.donation_accounts for select using (is_active = true);

drop policy if exists "public insert donation_confirmations" on public.donation_confirmations;
create policy "public insert donation_confirmations" on public.donation_confirmations for insert with check (true);

drop policy if exists "public read active mosque_programs" on public.mosque_programs;
create policy "public read active mosque_programs" on public.mosque_programs for select using (status = 'active');

drop policy if exists "public read active duty_schedules" on public.duty_schedules;
create policy "public read active duty_schedules" on public.duty_schedules for select using (status = 'active');

drop policy if exists "public read published islamic_books" on public.islamic_books;
create policy "public read published islamic_books" on public.islamic_books for select using (status = 'published');

drop policy if exists "public read finance_reports" on public.finance_reports;
create policy "public read finance_reports" on public.finance_reports for select using (true);

drop policy if exists "public insert contact_messages" on public.contact_messages;
create policy "public insert contact_messages" on public.contact_messages for insert with check (true);

-- Server-side admin/API memakai SUPABASE_SERVICE_ROLE_KEY, sehingga bisa bypass RLS.
-- Reload schema cache Supabase/PostgREST.
notify pgrst, 'reload schema';

-- =========================================================
-- Isi Kitab Islam: bab, matan, terjemah, dan catatan kajian.
-- Aman dijalankan berkali-kali.
-- =========================================================

create table if not exists public.islamic_book_sections (
  id uuid primary key default gen_random_uuid(),
  book_slug text not null,
  title text not null,
  slug text,
  section_type text default 'Bab',
  arabic text,
  latin text,
  translation text,
  body text,
  notes text,
  position int not null default 0,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.islamic_book_sections add column if not exists book_slug text;
alter table public.islamic_book_sections add column if not exists title text;
alter table public.islamic_book_sections add column if not exists slug text;
alter table public.islamic_book_sections add column if not exists section_type text default 'Bab';
alter table public.islamic_book_sections add column if not exists arabic text;
alter table public.islamic_book_sections add column if not exists latin text;
alter table public.islamic_book_sections add column if not exists translation text;
alter table public.islamic_book_sections add column if not exists body text;
alter table public.islamic_book_sections add column if not exists notes text;
alter table public.islamic_book_sections add column if not exists position int not null default 0;
alter table public.islamic_book_sections add column if not exists status text not null default 'published';
alter table public.islamic_book_sections add column if not exists created_at timestamptz not null default now();
alter table public.islamic_book_sections add column if not exists updated_at timestamptz not null default now();

create unique index if not exists islamic_book_sections_book_slug_slug_idx
on public.islamic_book_sections(book_slug, slug)
where slug is not null;

create index if not exists islamic_book_sections_book_status_position_idx
on public.islamic_book_sections(book_slug, status, position, created_at);

alter table public.islamic_book_sections enable row level security;

drop policy if exists "public read published islamic_book_sections" on public.islamic_book_sections;
create policy "public read published islamic_book_sections"
on public.islamic_book_sections
for select
using (status = 'published');

drop policy if exists "service role manage islamic_book_sections" on public.islamic_book_sections;
create policy "service role manage islamic_book_sections"
on public.islamic_book_sections
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

notify pgrst, 'reload schema';
