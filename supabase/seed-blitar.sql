-- Seed data awal Masjid Digital - FINAL khusus Kab. Blitar, Jawa Timur.
-- Jalankan setelah supabase/schema.sql di Supabase SQL Editor.
-- Aman dijalankan berkali-kali.

-- Bersihkan data lama yang masih mengarah ke Jakarta.
delete from public.fasting_schedules
where type = 'ramadhan'
  and (province = 'DKI Jakarta' or city = 'Kota Jakarta Pusat');

-- Profil Masjid: update semua row lama agar tidak tetap memakai Jakarta.
update public.mosque_profile set
  name = 'Masjid Nurussuhudin',
  tagline = 'Pusat ibadah, dakwah, pendidikan, dan layanan umat Kab. Blitar.',
  description = 'Website digital Masjid Nurussuhudin untuk informasi jadwal sholat, jadwal puasa, kajian, donasi, galeri, dan laporan keuangan.',
  address = 'Gunung Gede, Sumberbendo, Kab. Blitar, Jawa Timur, Indonesia',
  city = 'Gunung Gede Sumber Bendo, Kab. Blitar',
  phone = '+62 812-3456-7890',
  whatsapp = '6281234567890',
  email = 'pengurus@masjid-nurussuhudin.example',
  map_url = 'https://maps.google.com/?q=Gunung+Gede+Sumberbendo+Kabupaten+Blitar+Jawa+Timur',
  updated_at = now();

insert into public.mosque_profile (
  name,
  tagline,
  description,
  address,
  city,
  phone,
  whatsapp,
  email,
  map_url
)
select
  'Masjid Nurussuhudin',
  'Pusat ibadah, dakwah, pendidikan, dan layanan umat Kab. Blitar.',
  'Website digital Masjid Nurussuhudin untuk informasi jadwal sholat, jadwal puasa, kajian, donasi, galeri, dan laporan keuangan.',
  'Gunung Gede, Sumberbendo, Kab. Blitar, Jawa Timur, Indonesia',
  'Gunung Gede Sumber Bendo, Kab. Blitar',
  '+62 812-3456-7890',
  '6281234567890',
  'pengurus@masjid-nurussuhudin.example',
  'https://maps.google.com/?q=Gunung+Gede+Sumberbendo+Kabupaten+Blitar+Jawa+Timur'
where not exists (select 1 from public.mosque_profile);

-- Jadwal sholat manual fallback Kab. Blitar.
update public.prayer_settings set
  provider = 'manual',
  province = 'Jawa Timur',
  city = 'Kab. Blitar',
  latitude = -8.2327,
  longitude = 112.1621,
  manual_times = '{"imsak":"04:08","subuh":"04:18","dzuhur":"11:49","ashar":"14:56","maghrib":"17:57","isya":"19:06"}'::jsonb,
  is_manual_override = true,
  updated_at = now();

insert into public.prayer_settings (
  provider,
  province,
  city,
  latitude,
  longitude,
  manual_times,
  is_manual_override
)
select
  'manual',
  'Jawa Timur',
  'Kab. Blitar',
  -8.2327,
  112.1621,
  '{"imsak":"04:08","subuh":"04:18","dzuhur":"11:49","ashar":"14:56","maghrib":"17:57","isya":"19:06"}'::jsonb,
  true
where not exists (select 1 from public.prayer_settings where province = 'Jawa Timur' and city = 'Kab. Blitar');

insert into public.events (title, slug, description, speaker, event_date, event_time, location, category, status)
values
  ('Kajian Rutin Ba''da Maghrib', 'kajian-rutin-bada-maghrib', 'Kajian tematik fiqih ibadah dan akhlak untuk jamaah umum di wilayah Kab. Blitar.', 'Ustadz Ahmad Fauzi', 'Setiap Rabu', '18:15 WIB', 'Ruang Utama Masjid', 'Kajian Rutin', 'active'),
  ('Jumat Berkah dan Santunan', 'jumat-berkah-santunan', 'Program berbagi makanan dan bantuan sosial untuk warga sekitar Kab. Blitar.', 'DKM Masjid', 'Setiap Jumat', '13:00 WIB', 'Halaman Masjid', 'Sosial', 'active'),
  ('TPQ Anak Sore', 'tpq-anak-sore', 'Belajar membaca Al-Qur’an, hafalan surat pendek, dan adab harian.', 'Tim Pengajar TPQ', 'Senin - Kamis', '16:00 WIB', 'Kelas TPQ', 'Pendidikan', 'active')
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  speaker = excluded.speaker,
  event_date = excluded.event_date,
  event_time = excluded.event_time,
  location = excluded.location,
  category = excluded.category,
  status = excluded.status,
  updated_at = now();

insert into public.announcements (title, slug, description, published_date, status)
values
  ('Pendaftaran Relawan Ramadhan Dibuka', 'pendaftaran-relawan-ramadhan', 'DKM membuka pendaftaran relawan untuk program takjil, kebersihan, dan dokumentasi kegiatan Ramadhan di Kab. Blitar.', '26 Mei 2026', 'published'),
  ('Informasi Perawatan Fasilitas Masjid', 'perawatan-fasilitas-masjid', 'Perawatan fasilitas masjid dilakukan berkala agar jamaah tetap nyaman beribadah.', '25 Mei 2026', 'published')
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  published_date = excluded.published_date,
  status = excluded.status,
  updated_at = now();

insert into public.articles (title, slug, excerpt, content, published_date, status)
values
  ('Keutamaan Sholat Berjamaah di Masjid', 'keutamaan-sholat-berjamaah', 'Ringkasan singkat tentang pentingnya menjaga sholat berjamaah dan memakmurkan masjid.', 'Isi artikel dapat diedit dari admin atau langsung dari Supabase.', '24 Mei 2026', 'published'),
  ('Adab Menghadiri Kajian Ilmu', 'adab-menghadiri-kajian-ilmu', 'Panduan praktis untuk jamaah agar kajian berjalan tertib, nyaman, dan bermanfaat.', 'Isi artikel dapat diedit dari admin atau langsung dari Supabase.', '21 Mei 2026', 'published')
on conflict (slug) do update set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  published_date = excluded.published_date,
  status = excluded.status,
  updated_at = now();

insert into public.donation_accounts (bank_name, account_number, account_holder, category, is_active)
select 'Bank Syariah Indonesia', '1234567890', 'DKM Masjid Nurussuhudin', 'Infaq Masjid', true
where not exists (select 1 from public.donation_accounts where account_number = '1234567890');

update public.donation_accounts
set account_holder = 'DKM Masjid Nurussuhudin', updated_at = now()
where account_number = '1234567890';

insert into public.finance_reports (type, title, amount, description, transaction_date)
select seed.type, seed.title, seed.amount, seed.description, seed.transaction_date
from (
  values
    ('Pemasukan', 'Infaq Jumat', 4250000, 'Infaq jamaah sholat Jumat', '2026-05-22'::date),
    ('Pemasukan', 'Donasi Pembangunan', 8500000, 'Donasi jamaah untuk pembangunan', '2026-05-20'::date),
    ('Pengeluaran', 'Operasional Listrik dan Air', 1450000, 'Pembayaran operasional masjid', '2026-05-18'::date),
    ('Pengeluaran', 'Kebersihan Masjid', 750000, 'Honor dan alat kebersihan', '2026-05-17'::date)
) as seed(type, title, amount, description, transaction_date)
where not exists (
  select 1 from public.finance_reports fr
  where fr.title = seed.title and fr.transaction_date = seed.transaction_date
);

insert into public.gallery_albums (title, slug, description)
values ('Kegiatan Masjid', 'kegiatan-masjid', 'Dokumentasi kegiatan Masjid Nurussuhudin')
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  updated_at = now();

-- Jadwal puasa manual fallback Kab. Blitar.
insert into public.fasting_schedules (
  type, hijri_year, gregorian_year, province, city, ramadhan_day, hijri_date,
  gregorian_date, imsak, subuh, dzuhur, ashar, maghrib, isya, source, is_manual_override
)
select
  'ramadhan',
  '1447 H',
  '2026 M',
  'Jawa Timur',
  'Kab. Blitar',
  day,
  day || ' Ramadhan 1447 H',
  ('2026-02-18'::date + (day - 1))::date,
  '04:08',
  '04:18',
  '11:49',
  '14:56',
  '17:57',
  '19:06',
  'manual',
  true
from generate_series(1, 30) as day
where not exists (
  select 1 from public.fasting_schedules
  where type = 'ramadhan'
    and hijri_year = '1447 H'
    and province = 'Jawa Timur'
    and city = 'Kab. Blitar'
);

insert into public.banners (title, description, image_url, target_url, position, is_active)
select
  'Selamat Datang di Masjid Nurussuhudin',
  'Pusat ibadah, kajian, infaq, dan layanan umat Kab. Blitar.',
  '/hero-masjid.jpg',
  '/',
  1,
  true
where not exists (select 1 from public.banners where title = 'Selamat Datang di Masjid Nurussuhudin');

insert into public.settings (key, value)
values
  ('site_theme', '{"primaryColor":"emerald","mode":"light","style":"clean-islamic"}'::jsonb),
  ('contact', '{"whatsapp":"6281234567890","email":"pengurus@masjid-nurussuhudin.example","instagram":"@masjid_nurussuhudin"}'::jsonb),
  ('default_location', '{"province":"Jawa Timur","city":"Kab. Blitar","place":"Gunung Gede Sumber Bendo, Kab. Blitar","latitude":"-8.2327","longitude":"112.1621"}'::jsonb)
on conflict (key) do update set
  value = excluded.value,
  updated_at = now();

insert into public.mosque_officials (name, position, phone, email, photo_url, bio, sort_order, is_active)
select seed.name, seed.position, seed.phone, seed.email, seed.photo_url, seed.bio, seed.sort_order, seed.is_active
from (
  values
    ('H. Abdul Rohman', 'Ketua Takmir', '6281234567890', '', '', 'Koordinator utama kegiatan ibadah, dakwah, dan layanan jamaah Masjid Nurussuhudin.', 1, true),
    ('M. Khoirul Anam', 'Sekretaris', '', '', '', 'Mengelola administrasi, surat menyurat, dan dokumentasi kegiatan masjid.', 2, true),
    ('Siti Aminah', 'Bendahara', '', '', '', 'Mengelola pencatatan infaq, donasi, dan laporan keuangan masjid.', 3, true)
) as seed(name, position, phone, email, photo_url, bio, sort_order, is_active)
where not exists (
  select 1 from public.mosque_officials mo
  where mo.name = seed.name and mo.position = seed.position
);

-- Program Masjid Kab. Blitar.
insert into public.mosque_programs (title, slug, description, category, image_url, target_amount, collected_amount, status, position, position_order)
values
  ('Jumat Berkah', 'jumat-berkah', 'Program berbagi makanan dan bantuan sosial untuk jamaah serta warga sekitar.', 'Sosial', '', 5000000, 1250000, 'active', 1, 1),
  ('TPQ Anak', 'tpq-anak', 'Program pendidikan Al-Qur’an, adab harian, dan hafalan surat pendek untuk anak-anak.', 'Pendidikan', '', 0, 0, 'active', 2, 2),
  ('Perawatan Masjid', 'perawatan-masjid', 'Program perawatan fasilitas, kebersihan, dan kenyamanan ibadah jamaah.', 'Operasional', '', 7500000, 2100000, 'active', 3, 3)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  category = excluded.category,
  image_url = excluded.image_url,
  target_amount = excluded.target_amount,
  collected_amount = excluded.collected_amount,
  status = excluded.status,
  position = excluded.position,
  position_order = excluded.position_order,
  updated_at = now();

-- Jadwal petugas imam, khatib, muadzin.
insert into public.duty_schedules (
  title,
  schedule_date,
  duty_date,
  day_label,
  prayer,
  prayer_name,
  imam,
  imam_name,
  muadzin,
  muadzin_name,
  khatib,
  khatib_name,
  bilal,
  bilal_name,
  location,
  note,
  notes,
  status,
  position,
  position_order
)
select
  seed.title,
  seed.schedule_date,
  seed.schedule_date,
  seed.day_label,
  seed.prayer_name,
  seed.prayer_name,
  seed.imam,
  seed.imam,
  seed.muadzin,
  seed.muadzin,
  seed.khatib,
  seed.khatib,
  seed.bilal,
  seed.bilal,
  seed.location,
  seed.notes,
  seed.notes,
  seed.status,
  seed.position,
  seed.position
from (
  values
    ('Petugas Jumat Pekan Ini', current_date, 'Jumat', 'Jumat', 'H. Abdul Rohman', 'M. Khoirul Anam', 'Ustadz Ahmad Fauzi', 'Ahmad Zainuri', 'Ruang Utama Masjid', 'Jadwal dapat berubah sesuai keputusan takmir.', 'active', 1),
    ('Petugas Sholat Maghrib', current_date, 'Harian', 'Maghrib', 'Ustadz Ahmad Fauzi', 'Ahmad Zainuri', '', '', 'Ruang Utama Masjid', 'Petugas harian Masjid Nurussuhudin.', 'active', 2),
    ('Petugas Sholat Subuh', current_date + interval '1 day', 'Harian', 'Subuh', 'H. Abdul Rohman', 'M. Khoirul Anam', '', '', 'Ruang Utama Masjid', 'Petugas harian Masjid Nurussuhudin.', 'active', 3)
) as seed(title, schedule_date, day_label, prayer_name, imam, muadzin, khatib, bilal, location, notes, status, position)
where not exists (
  select 1 from public.duty_schedules ds
  where ds.title = seed.title and ds.schedule_date = seed.schedule_date and ds.prayer_name = seed.prayer_name
);

notify pgrst, 'reload schema';
