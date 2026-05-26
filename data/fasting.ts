export type FastingScheduleItem = {
  day: number
  hijriDate: string
  gregorianDate: string
  imsak: string
  subuh: string
  dzuhur: string
  ashar: string
  maghrib: string
  isya: string
}

export type SunnahFastItem = {
  title: string
  date: string
  hijriDate: string
  type: 'senin-kamis' | 'ayyamul-bidh' | 'arafah' | 'asyura' | 'syawal' | 'custom'
  description: string
}

export const fastingMeta = {
  provider: 'Fallback Manual Kab. Blitar',
  province: 'Jawa Timur',
  city: 'Kab. Blitar',
  hijriYear: '1447 H',
  gregorianYear: '2026 M',
  note: 'Fallback lokal khusus Kab. Blitar, Jawa Timur. Untuk produksi gunakan FASTING_API_PROVIDER=equran.',
}

export const ramadhanSchedule: FastingScheduleItem[] = [
  { day: 1, hijriDate: '1 Ramadhan 1447 H', gregorianDate: '2026-02-18', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:56', maghrib: '17:57', isya: '19:06' },
  { day: 2, hijriDate: '2 Ramadhan 1447 H', gregorianDate: '2026-02-19', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:56', maghrib: '17:57', isya: '19:06' },
  { day: 3, hijriDate: '3 Ramadhan 1447 H', gregorianDate: '2026-02-20', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:56', maghrib: '17:57', isya: '19:06' },
  { day: 4, hijriDate: '4 Ramadhan 1447 H', gregorianDate: '2026-02-21', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:56', maghrib: '17:57', isya: '19:06' },
  { day: 5, hijriDate: '5 Ramadhan 1447 H', gregorianDate: '2026-02-22', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:55', maghrib: '17:56', isya: '19:06' },
  { day: 6, hijriDate: '6 Ramadhan 1447 H', gregorianDate: '2026-02-23', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:55', maghrib: '17:56', isya: '19:05' },
  { day: 7, hijriDate: '7 Ramadhan 1447 H', gregorianDate: '2026-02-24', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:55', maghrib: '17:56', isya: '19:05' },
  { day: 8, hijriDate: '8 Ramadhan 1447 H', gregorianDate: '2026-02-25', imsak: '04:08', subuh: '04:18', dzuhur: '11:49', ashar: '14:55', maghrib: '17:56', isya: '19:05' },
  { day: 9, hijriDate: '9 Ramadhan 1447 H', gregorianDate: '2026-02-26', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:54', maghrib: '17:55', isya: '19:05' },
  { day: 10, hijriDate: '10 Ramadhan 1447 H', gregorianDate: '2026-02-27', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:54', maghrib: '17:55', isya: '19:05' },
  { day: 11, hijriDate: '11 Ramadhan 1447 H', gregorianDate: '2026-02-28', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:54', maghrib: '17:55', isya: '19:04' },
  { day: 12, hijriDate: '12 Ramadhan 1447 H', gregorianDate: '2026-03-01', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:54', maghrib: '17:55', isya: '19:04' },
  { day: 13, hijriDate: '13 Ramadhan 1447 H', gregorianDate: '2026-03-02', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:53', maghrib: '17:54', isya: '19:04' },
  { day: 14, hijriDate: '14 Ramadhan 1447 H', gregorianDate: '2026-03-03', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:53', maghrib: '17:54', isya: '19:04' },
  { day: 15, hijriDate: '15 Ramadhan 1447 H', gregorianDate: '2026-03-04', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:53', maghrib: '17:54', isya: '19:04' },
  { day: 16, hijriDate: '16 Ramadhan 1447 H', gregorianDate: '2026-03-05', imsak: '04:08', subuh: '04:18', dzuhur: '11:48', ashar: '14:53', maghrib: '17:54', isya: '19:03' },
  { day: 17, hijriDate: '17 Ramadhan 1447 H', gregorianDate: '2026-03-06', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:52', maghrib: '17:53', isya: '19:03' },
  { day: 18, hijriDate: '18 Ramadhan 1447 H', gregorianDate: '2026-03-07', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:52', maghrib: '17:53', isya: '19:03' },
  { day: 19, hijriDate: '19 Ramadhan 1447 H', gregorianDate: '2026-03-08', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:52', maghrib: '17:53', isya: '19:03' },
  { day: 20, hijriDate: '20 Ramadhan 1447 H', gregorianDate: '2026-03-09', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:52', maghrib: '17:53', isya: '19:03' },
  { day: 21, hijriDate: '21 Ramadhan 1447 H', gregorianDate: '2026-03-10', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:51', maghrib: '17:52', isya: '19:02' },
  { day: 22, hijriDate: '22 Ramadhan 1447 H', gregorianDate: '2026-03-11', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:51', maghrib: '17:52', isya: '19:02' },
  { day: 23, hijriDate: '23 Ramadhan 1447 H', gregorianDate: '2026-03-12', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:51', maghrib: '17:52', isya: '19:02' },
  { day: 24, hijriDate: '24 Ramadhan 1447 H', gregorianDate: '2026-03-13', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:51', maghrib: '17:52', isya: '19:02' },
  { day: 25, hijriDate: '25 Ramadhan 1447 H', gregorianDate: '2026-03-14', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:02' },
  { day: 26, hijriDate: '26 Ramadhan 1447 H', gregorianDate: '2026-03-15', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:01' },
  { day: 27, hijriDate: '27 Ramadhan 1447 H', gregorianDate: '2026-03-16', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:01' },
  { day: 28, hijriDate: '28 Ramadhan 1447 H', gregorianDate: '2026-03-17', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:01' },
  { day: 29, hijriDate: '29 Ramadhan 1447 H', gregorianDate: '2026-03-18', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:01' },
  { day: 30, hijriDate: '30 Ramadhan 1447 H', gregorianDate: '2026-03-19', imsak: '04:08', subuh: '04:18', dzuhur: '11:47', ashar: '14:50', maghrib: '17:51', isya: '19:01' },
]

export const sunnahFasts: SunnahFastItem[] = [
  {
    title: 'Puasa Senin Kamis',
    date: 'Setiap Senin dan Kamis',
    hijriDate: '-',
    type: 'senin-kamis',
    description: 'Puasa sunnah rutin mingguan. Jadwal mengikuti kalender Hijriah dan pengumuman DKM.',
  },
  {
    title: 'Ayyamul Bidh',
    date: 'Tanggal 13, 14, 15 Hijriah',
    hijriDate: '13–15 setiap bulan Hijriah',
    type: 'ayyamul-bidh',
    description: 'Puasa sunnah pada pertengahan bulan Hijriah.',
  },
  {
    title: 'Puasa Arafah',
    date: '9 Dzulhijjah',
    hijriDate: '9 Dzulhijjah',
    type: 'arafah',
    description: 'Puasa sunnah sebelum Idul Adha bagi yang tidak berhaji.',
  },
]
