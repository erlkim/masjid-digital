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

-- =========================================================
-- Kitab Islam / Perpustakaan Masjid
-- Katalog kitab diganti menjadi koleksi PDF publik/wakaf dari Waqfeya/Archive.org.
-- Kitab lama yang belum punya bacaan lengkap dihapus agar tidak membingungkan jamaah.
-- =========================================================

-- =========================================================
-- Kitab Islam: PDF Arab publik/wakaf + ringkasan Bahasa Indonesia
-- =========================================================
delete from public.islamic_book_sections where book_slug in ('tafsir-jalalain', 'riyadhus-shalihin', 'arbain-nawawi', 'bulughul-maram', 'safinatun-najah', 'fathul-qarib', 'aqidatul-awam', 'talim-mutaallim', 'mawlid-al-barzanji');
delete from public.islamic_books where slug in ('tafsir-jalalain', 'riyadhus-shalihin', 'arbain-nawawi', 'bulughul-maram', 'safinatun-najah', 'fathul-qarib', 'aqidatul-awam', 'talim-mutaallim', 'mawlid-al-barzanji');

insert into public.islamic_books (
  title,
  slug,
  author,
  category,
  description,
  summary_id,
  language,
  level,
  cover_url,
  file_url,
  external_url,
  source_label,
  license_note,
  teacher_note,
  status,
  position
)
values
  ('Al-Qur’anul Karim', 'al-quranul-karim', 'Kalamullah', 'Al-Qur’an', 'Mushaf Al-Qur’an sebagai rujukan utama ibadah, tilawah, tadabbur, dan pembelajaran umat Islam. Pembaca ayat memakai API EQuran.', 'Al-Qur’an ditampilkan melalui pembaca ayat yang memuat teks Arab, latin, terjemah, dan audio jika tersedia dari API EQuran. Ini menjadi rujukan utama sebelum kitab-kitab pendukung.', 'Arab / Indonesia', 'Semua Jamaah', '', '', '/kitab/quran', 'EQuran API', 'Data Al-Qur’an dibaca dari layanan EQuran. Penggunaan mengikuti ketentuan layanan sumber data.', 'Gunakan untuk tilawah, tadabbur, dan rujukan ayat dalam kajian masjid.', 'published', 1),
  ('متن الآجرومية ويليه ملحة الإعراب', 'matn-ajurumiyyah', 'Ibnu Ajurrum', 'Nahwu', 'Matan dasar ilmu nahwu untuk pemula. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kitab dasar nahwu untuk mengenal susunan kalimat Arab, i’rab, isim, fi’il, huruf, dan kaidah awal membaca kitab gundul.', 'Arab', 'Pemula', '', 'https://www.archive.org/download/waqmamme/mamme.pdf', 'https://waqfeya.net/books/%D9%85%D8%AA%D9%86-%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9-%D9%88%D9%8A%D9%84%D9%8A%D9%87-%D9%85%D9%84%D8%AD%D8%A9-%D8%A7%D9%84%D8%A5%D8%B9%D8%B1%D8%A7%D8%A8/1888f19b510e4821bd47d552f42391fd', 'Waqfeya / Archive.org', 'Tautan diarahkan ke koleksi publik/wakaf. Website hanya menampilkan link/PDF sumber dan tidak mengklaim kepemilikan naskah.', 'Cocok sebagai pembuka kelas kitab kuning pemula sebelum masuk Fathul Qarib atau matan fiqih lain.', 'published', 2),
  ('متن الورقات - نظم الورقات', 'matn-waraqat', 'Imam Al-Juwayni / Al-Imrithi', 'Ushul Fiqh', 'Matan ringkas ushul fiqih. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kitab pengantar ushul fiqih yang membahas dalil, hukum syar’i, perintah, larangan, umum-khusus, ijma’, qiyas, dan cara memahami hukum.', 'Arab', 'Pemula - Menengah', '', 'https://archive.org/download/FP126991/126991.pdf', 'https://waqfeya.net/books/%D9%85%D8%AA%D9%86-%D8%A7%D9%84%D9%88%D8%B1%D9%82%D8%A7%D8%AA--%D9%86%D8%B8%D9%85-%D8%A7%D9%84%D9%88%D8%B1%D9%82%D8%A7%D8%AA-428a99922f5740669215bcce7647cae4', 'Waqfeya / Archive.org', 'Tautan memakai sumber publik/wakaf. Pengurus dapat mengganti link jika menemukan sumber resmi yang lebih sesuai.', 'Dianjurkan dipelajari bersama guru karena istilah ushul fiqih padat dan teknis.', 'published', 3),
  ('تحفة الأطفال والمقدمة الجزرية', 'tuhfatul-athfal-jazariyyah', 'Sulaiman Al-Jamzuri / Ibn Al-Jazari', 'Tajwid', 'Matan tajwid dasar: Tuhfatul Athfal dan Muqaddimah Jazariyyah. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Rujukan dasar tajwid untuk hukum nun mati, mim mati, mad, makharijul huruf, dan pembiasaan bacaan Al-Qur’an yang benar.', 'Arab', 'Pemula', '', 'https://archive.org/download/tuhatfFP/tuhatf.pdf', 'https://waqfeya.net/books/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%AA%D8%B4%D8%AA%D9%85%D9%84-%D8%B9%D9%84%D9%89-%D8%AA%D8%AD%D9%81%D8%A9-%D8%A7%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84-%D9%88%D8%A7%D9%84%D8%BA%D9%84%D9%85%D8%A7%D9%86-%D9%81%D9%8A-%D8%AA%D8%AC%D9%88%D9%8A%D8%AF-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86-%D9%88%D8%A7%D9%84%D9%85%D9%82%D8%AF%D9%85%D8%A9-%D8%A7%D9%84%D8%AC%D8%B2%D8%B1%D9%8A%D8%A9-7954d8e3e29b48aca875b21558fb6f2f', 'Waqfeya / Archive.org', 'Sumber PDF berasal dari koleksi publik/wakaf. Tidak memakai PDF terjemahan penerbit berhak cipta.', 'Bagus untuk TPQ, remaja masjid, dan kelas tahsin. Praktik bacaan tetap perlu talaqqi.', 'published', 4),
  ('متن القطر = قطر الندى وبل الصدى', 'matn-qatrun-nada', 'Ibn Hisham Al-Anshari', 'Nahwu', 'Matan nahwu ringkas karya Ibn Hisham. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kitab nahwu level menengah untuk memperkuat pemahaman i’rab, struktur kalimat, dan kaidah bahasa Arab setelah dasar-dasar Ajurumiyyah.', 'Arab', 'Menengah', '', 'https://archive.org/download/WAQ40733/40733.pdf', 'https://waqfeya.net/books/%D9%85%D8%AA%D9%86-%D8%A7%D9%84%D9%82%D8%B7%D8%B1-%D9%82%D8%B7%D8%B1-%D8%A7%D9%84%D9%86%D8%AF%D9%89-%D9%88%D8%A8%D9%84-%D8%A7%D9%84%D8%B5%D8%AF%D9%89-6555420fd0974eb284980bebef90f224', 'Waqfeya / Archive.org', 'Tautan merujuk ke sumber publik/wakaf; pengurus dapat mengganti ke sumber resmi lain bila diperlukan.', 'Lebih cocok untuk jamaah yang sudah mengenal dasar nahwu.', 'published', 5),
  ('شرح قطر الندى وبل الصدى', 'sharh-qatrun-nada', 'Ibn Hisham Al-Anshari', 'Nahwu', 'Syarah ilmu nahwu Qatrun Nada. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Penjelasan lebih luas atas Qatrun Nada untuk membantu santri memahami contoh, rincian i’rab, dan pembahasan nahwu lanjutan.', 'Arab', 'Menengah', '', 'https://archive.org/download/FP66094/66094.pdf', 'https://waqfeya.net/books/%D8%B4%D8%B1%D8%AD-%D9%82%D8%B7%D8%B1-%D8%A7%D9%84%D9%86%D8%AF%D9%89-%D9%88%D8%A8%D9%84-%D8%A7%D9%84%D8%B5%D8%AF%D9%89-%D8%B7-%D8%A7%D9%84%D8%A3%D9%88%D9%82%D8%A7%D9%81-%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9-f2872a16b1654151929d40db1ec2fe12', 'Waqfeya / Archive.org', 'Sumber PDF diarahkan ke koleksi publik/wakaf, bukan salinan komersial dari penerbit lokal.', 'Dipakai sebagai bahan pendamping bagi pengajar atau santri tingkat menengah.', 'published', 6),
  ('المنظومة البيقونية ويليها متن نخبة الفكر', 'bayquniyyah-nukhbatul-fikar', 'Al-Bayquni / Ibn Hajar Al-Asqalani', 'Musthalah Hadis', 'Matan dasar ilmu musthalah hadis: Bayquniyyah dan Nukhbatul Fikar. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Pengantar ilmu hadis untuk mengenal istilah shahih, hasan, dhaif, sanad, matan, rawi, dan kaidah dasar penilaian riwayat.', 'Arab', 'Pemula - Menengah', '', 'https://archive.org/download/FPmnbankfk/mnbankfk.pdf', 'https://waqfeya.net/books/%D8%A7%D9%84%D9%85%D9%86%D8%B8%D9%88%D9%85%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D9%82%D9%88%D9%86%D9%8A%D8%A9-%D9%88%D9%8A%D9%84%D9%8A%D9%87%D8%A7-%D9%85%D8%AA%D9%86-%D9%86%D8%AE%D8%A8%D8%A9-%D8%A7%D9%84%D9%81%D9%83%D8%B1-7765f2750a354a8a8b9e7dafe27dfe28', 'Waqfeya / Archive.org', 'Tautan memakai koleksi publik/wakaf. Ringkasan Indonesia ditulis sebagai deskripsi umum, bukan salinan terjemahan berhak cipta.', 'Cocok untuk kelas pengantar ilmu hadis sebelum membaca kitab hadis tematik.', 'published', 7),
  ('متن الرحبية والفوائد الجلية', 'matn-rahbiyyah', 'Al-Rahbi / Abdul Aziz bin Baz', 'Faraidh', 'Materi dasar ilmu faraidh/waris. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kitab pengantar ilmu waris Islam yang membahas ahli waris, bagian-bagian waris, dan kaidah pembagian harta peninggalan.', 'Arab', 'Menengah', '', 'https://archive.org/download/waq33334/33334.pdf', 'https://waqfeya.net/books/%D9%85%D8%AA%D9%86-%D8%A7%D9%84%D8%B1%D8%AD%D8%A8%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D9%81%D9%88%D8%A7%D8%A6%D8%AF-%D8%A7%D9%84%D8%AC%D9%84%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%AD%D8%AB-%D8%A7%D9%84%D9%81%D8%B1%D8%B6%D9%8A%D8%A9-4116b73f6eed406bb26bfbc8d7f6a273', 'Waqfeya / Archive.org', 'PDF dirujuk dari sumber publik/wakaf. Untuk praktik pembagian waris, tetap perlu pendampingan ahli.', 'Dapat dipakai untuk kajian tematik keluarga dan muamalah, bukan sebagai keputusan hukum final.', 'published', 8),
  ('متن الأخضري في العبادات', 'matn-akhdari', 'Abdul Rahman Al-Akhdari', 'Fiqih Ibadah', 'Matan ringkas fiqih ibadah. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kitab ringkas tentang dasar ibadah, terutama thaharah dan shalat, yang cocok sebagai bahan pengantar fiqih praktis.', 'Arab', 'Pemula', '', 'https://archive.org/download/maememmaemem/maemem.pdf', 'https://waqfeya.net/books/%D9%85%D8%AA%D9%86-%D8%A7%D9%84%D8%A3%D8%AE%D8%B6%D8%B1%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%AF%D8%A7%D8%AA-%D8%B9%D9%84%D9%89-%D9%85%D8%B0%D9%87%D8%A8-%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85-%D9%85%D8%A7%D9%84%D9%83-477603bd010f41d4830c13c7895a621a', 'Waqfeya / Archive.org', 'Sumber PDF publik/wakaf. Ringkasan bahasa Indonesia dibuat sendiri untuk navigasi jamaah.', 'Cocok untuk kelas dasar fiqih ibadah, dengan catatan madzhab dan istilah perlu dijelaskan pengajar.', 'published', 9),
  ('مجموع المتون الكبير', 'majmu-mutun-kabir', 'Kumpulan Ulama', 'Kumpulan Matan', 'Kumpulan besar berbagai matan dalam banyak cabang ilmu: tauhid, nahwu, tajwid, faraidh, ushul, dan lainnya. Sumber PDF berasal dari koleksi publik Al-Maktabah Al-Waqfiyyah/Archive.org.', 'Kumpulan berbagai matan ringkas dalam disiplin ilmu Islam. Cocok sebagai perpustakaan referensi untuk pengajar dan santri tingkat lanjut.', 'Arab', 'Menengah - Lanjutan', '', 'https://archive.org/download/WAQ58019/58019.pdf', 'https://waqfeya.net/books/%D9%85%D8%AC%D9%85%D9%88%D8%B9-%D8%A7%D9%84%D9%85%D8%AA%D9%88%D9%86-%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1-3287c8d11afd44cf94d97f34e8143c21', 'Waqfeya / Archive.org', 'Koleksi PDF publik/wakaf. Karena memuat banyak matan, gunakan sebagai referensi belajar bersama pengajar.', 'Lebih tepat dipakai sebagai bahan perpustakaan masjid, bukan materi tunggal untuk pemula.', 'published', 10)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  description = excluded.description,
  summary_id = excluded.summary_id,
  language = excluded.language,
  level = excluded.level,
  cover_url = excluded.cover_url,
  file_url = excluded.file_url,
  external_url = excluded.external_url,
  source_label = excluded.source_label,
  license_note = excluded.license_note,
  teacher_note = excluded.teacher_note,
  status = excluded.status,
  position = excluded.position,
  updated_at = now();

notify pgrst, 'reload schema';
