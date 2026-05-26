import { announcements as fallbackAnnouncements, articles as fallbackArticles, banners as fallbackBanners, dutySchedules as fallbackDutySchedules, events as fallbackEvents, financeReports as fallbackFinanceReports, gallery as fallbackGallery, islamicBooks as fallbackIslamicBooks, mosque as fallbackMosque, mosquePrograms as fallbackPrograms, officials as fallbackOfficials, prayerTimes as fallbackPrayerTimes } from '@/data/site'
import { fastingMeta, ramadhanSchedule, sunnahFasts } from '@/data/fasting'
import { getFallbackKitabSections, type KitabSection } from '@/data/kitab-contents'
import { canUseSupabaseAdmin, createSupabaseAdmin } from '@/lib/supabase'

export type PublicMosque = typeof fallbackMosque & {
  description?: string
  logo_url?: string
  hero_image_url?: string
}

export type PublicEvent = {
  id?: string
  title: string
  slug: string
  speaker?: string
  date: string
  time: string
  event_date?: string
  event_time?: string
  location?: string
  category?: string
  description?: string
  poster_url?: string
  status?: string
}

export type PublicAnnouncement = {
  id?: string
  title: string
  slug: string
  date: string
  published_date?: string
  description?: string
  status?: string
}

export type PublicArticle = {
  id?: string
  title: string
  slug: string
  date: string
  published_date?: string
  excerpt?: string
  content?: string
  cover_url?: string
  status?: string
}

export type PublicFinanceReport = {
  id?: string
  type: 'Pemasukan' | 'Pengeluaran' | string
  title: string
  amount: number
  date: string
  transaction_date?: string
  description?: string
  proof_url?: string
}

export type PublicDonationAccount = {
  id?: string
  bank_name: string
  account_number?: string
  account_holder?: string
  qris_url?: string
  category?: string
  is_active?: boolean
}

export type PublicGalleryImage = {
  id?: string
  title: string
  image_url?: string
  alt_text?: string
  position?: number
}

export type PublicOfficial = {
  id?: string
  name: string
  position?: string
  phone?: string
  email?: string
  photo_url?: string
  bio?: string
  sort_order?: number
  is_active?: boolean
}


export type PublicBanner = {
  id?: string
  title: string
  description?: string
  image_url?: string
  target_url?: string
  position?: number
  is_active?: boolean
}

export type PublicProgram = {
  id?: string
  title: string
  slug: string
  description?: string
  category?: string
  image_url?: string
  target_amount?: number
  collected_amount?: number
  status?: string
  position?: number
}

export type PublicDutySchedule = {
  id?: string
  title: string
  schedule_date?: string
  prayer_name?: string
  imam?: string
  muadzin?: string
  khatib?: string
  bilal?: string
  location?: string
  notes?: string
  status?: string
}


export type PublicIslamicBook = {
  id?: string
  title: string
  slug: string
  author?: string
  category?: string
  description?: string
  summary_id?: string
  source_label?: string
  license_note?: string
  teacher_note?: string
  language?: string
  level?: string
  cover_url?: string
  file_url?: string
  external_url?: string
  status?: string
  position?: number
}

export type PublicIslamicBookSection = KitabSection & {
  id?: string
  book_slug: string
  title: string
  slug?: string
  section_type?: string
  arabic?: string
  latin?: string
  translation?: string
  body?: string
  notes?: string
  position?: number
  status?: string
}

export type PublicFastingItem = {
  id?: string
  day: number
  ramadhan_day?: number
  hijriDate: string
  hijri_date?: string
  gregorianDate: string
  gregorian_date?: string
  imsak: string
  subuh: string
  dzuhur: string
  ashar: string
  maghrib: string
  isya: string
}

export type PublicFastingData = {
  meta: typeof fastingMeta
  data: PublicFastingItem[]
  sunnah: typeof sunnahFasts
  source: string
}

function text(value: unknown, fallback = '') {
  if (value === null || value === undefined) return fallback
  return String(value)
}

function numberValue(value: unknown, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function normalizeMosque(row: Record<string, unknown> | null | undefined): PublicMosque {
  if (!row) return fallbackMosque

  return {
    ...fallbackMosque,
    name: text(row.name, fallbackMosque.name),
    tagline: text(row.tagline, fallbackMosque.tagline),
    address: text(row.address, fallbackMosque.address),
    city: text(row.city, fallbackMosque.city),
    phone: text(row.phone, fallbackMosque.phone),
    whatsapp: text(row.whatsapp, fallbackMosque.whatsapp),
    email: text(row.email, fallbackMosque.email),
    mapUrl: text(row.map_url, fallbackMosque.mapUrl),
    description: text(row.description, ''),
    logo_url: text(row.logo_url, ''),
    hero_image_url: text(row.hero_image_url, ''),
  }
}

function normalizeEvent(row: Record<string, unknown>): PublicEvent {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Tanpa Judul'),
    slug: text(row.slug, ''),
    speaker: text(row.speaker, ''),
    date: text(row.event_date ?? row.date, ''),
    time: text(row.event_time ?? row.time, ''),
    event_date: text(row.event_date ?? row.date, ''),
    event_time: text(row.event_time ?? row.time, ''),
    location: text(row.location, ''),
    category: text(row.category, 'Kajian'),
    description: text(row.description, ''),
    poster_url: text(row.poster_url, ''),
    status: text(row.status, 'active'),
  }
}

function normalizeAnnouncement(row: Record<string, unknown>): PublicAnnouncement {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Tanpa Judul'),
    slug: text(row.slug, ''),
    date: text(row.published_date ?? row.date, ''),
    published_date: text(row.published_date ?? row.date, ''),
    description: text(row.description, ''),
    status: text(row.status, 'published'),
  }
}

function normalizeArticle(row: Record<string, unknown>): PublicArticle {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Tanpa Judul'),
    slug: text(row.slug, ''),
    date: text(row.published_date ?? row.date, ''),
    published_date: text(row.published_date ?? row.date, ''),
    excerpt: text(row.excerpt, ''),
    content: text(row.content, ''),
    cover_url: text(row.cover_url, ''),
    status: text(row.status, 'published'),
  }
}

function normalizeFinance(row: Record<string, unknown>): PublicFinanceReport {
  return {
    id: text(row.id, ''),
    type: text(row.type, 'Pemasukan'),
    title: text(row.title, 'Transaksi'),
    amount: numberValue(row.amount, 0),
    date: text(row.transaction_date ?? row.date, ''),
    transaction_date: text(row.transaction_date ?? row.date, ''),
    description: text(row.description, ''),
    proof_url: text(row.proof_url, ''),
  }
}

function normalizeDonationAccount(row: Record<string, unknown>): PublicDonationAccount {
  return {
    id: text(row.id, ''),
    bank_name: text(row.bank_name, fallbackMosque.bankName),
    account_number: text(row.account_number, fallbackMosque.bankAccount),
    account_holder: text(row.account_holder, fallbackMosque.bankHolder),
    qris_url: text(row.qris_url, ''),
    category: text(row.category, 'Infaq Masjid'),
    is_active: row.is_active !== false,
  }
}

function fallbackDonationAccount(): PublicDonationAccount {
  return {
    bank_name: fallbackMosque.bankName,
    account_number: fallbackMosque.bankAccount,
    account_holder: fallbackMosque.bankHolder,
    qris_url: '',
    category: 'Infaq Masjid',
    is_active: true,
  }
}

function normalizeGallery(row: Record<string, unknown>, index = 0): PublicGalleryImage {
  return {
    id: text(row.id, ''),
    title: text(row.title, `Foto ${index + 1}`),
    image_url: text(row.image_url, ''),
    alt_text: text(row.alt_text, ''),
    position: numberValue(row.position, index),
  }
}

function normalizeOfficial(row: Record<string, unknown>, index = 0): PublicOfficial {
  return {
    id: text(row.id, ''),
    name: text(row.name, 'Pengurus Masjid'),
    position: text(row.position, ''),
    phone: text(row.phone, ''),
    email: text(row.email, ''),
    photo_url: text(row.photo_url, ''),
    bio: text(row.bio, ''),
    sort_order: numberValue(row.sort_order, index + 1),
    is_active: row.is_active !== false,
  }
}

function fallbackOfficialsNormalized(): PublicOfficial[] {
  return fallbackOfficials.map((item, index) => normalizeOfficial(item as unknown as Record<string, unknown>, index))
}


function normalizeBanner(row: Record<string, unknown>, index = 0): PublicBanner {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Banner Masjid'),
    description: text(row.description ?? row.subtitle, ''),
    image_url: text(row.image_url, ''),
    target_url: text(row.target_url, '/'),
    position: numberValue(row.position, index + 1),
    is_active: row.is_active !== false,
  }
}

function normalizeProgram(row: Record<string, unknown>, index = 0): PublicProgram {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Program Masjid'),
    slug: text(row.slug, ''),
    description: text(row.description, ''),
    category: text(row.category, 'Program'),
    image_url: text(row.image_url, ''),
    target_amount: numberValue(row.target_amount, 0),
    collected_amount: numberValue(row.collected_amount, 0),
    status: text(row.status, 'active'),
    position: numberValue(row.position, index + 1),
  }
}

function normalizeDutySchedule(row: Record<string, unknown>): PublicDutySchedule {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Jadwal Petugas'),
    schedule_date: text(row.schedule_date, ''),
    prayer_name: text(row.prayer_name, ''),
    imam: text(row.imam, ''),
    muadzin: text(row.muadzin, ''),
    khatib: text(row.khatib, ''),
    bilal: text(row.bilal, ''),
    location: text(row.location, ''),
    notes: text(row.notes, ''),
    status: text(row.status, 'active'),
  }
}


function normalizeIslamicBook(row: Record<string, unknown>, index = 0): PublicIslamicBook {
  return {
    id: text(row.id, ''),
    title: text(row.title, 'Kitab Islam'),
    slug: text(row.slug, ''),
    author: text(row.author, ''),
    category: text(row.category, 'Kitab'),
    description: text(row.description, ''),
    summary_id: text(row.summary_id, ''),
    source_label: text(row.source_label, ''),
    license_note: text(row.license_note, ''),
    teacher_note: text(row.teacher_note, ''),
    language: text(row.language, ''),
    level: text(row.level, ''),
    cover_url: text(row.cover_url, ''),
    file_url: text(row.file_url, ''),
    external_url: text(row.external_url, ''),
    status: text(row.status, 'published'),
    position: numberValue(row.position, index + 1),
  }
}


function normalizeIslamicBookSection(row: Record<string, unknown>, index = 0): PublicIslamicBookSection {
  return {
    id: text(row.id, ''),
    book_slug: text(row.book_slug, ''),
    title: text(row.title, 'Isi Kitab'),
    slug: text(row.slug, ''),
    section_type: text(row.section_type, 'Bab'),
    arabic: text(row.arabic, ''),
    latin: text(row.latin, ''),
    translation: text(row.translation, ''),
    body: text(row.body, ''),
    notes: text(row.notes, ''),
    position: numberValue(row.position, index + 1),
    status: text(row.status, 'published'),
  }
}

function fallbackIslamicBookSectionsNormalized(slug: string): PublicIslamicBookSection[] {
  return getFallbackKitabSections(slug).map((item, index) => normalizeIslamicBookSection(item as unknown as Record<string, unknown>, index))
}

function fallbackIslamicBooksNormalized(): PublicIslamicBook[] {
  return fallbackIslamicBooks.map((item, index) => normalizeIslamicBook(item as unknown as Record<string, unknown>, index))
}

function fallbackBannersNormalized(): PublicBanner[] {
  return fallbackBanners.map((item, index) => normalizeBanner(item as unknown as Record<string, unknown>, index))
}

function fallbackProgramsNormalized(): PublicProgram[] {
  return fallbackPrograms.map((item, index) => normalizeProgram(item as unknown as Record<string, unknown>, index))
}

function fallbackDutySchedulesNormalized(): PublicDutySchedule[] {
  return fallbackDutySchedules.map((item) => normalizeDutySchedule(item as unknown as Record<string, unknown>))
}

function normalizeFasting(row: Record<string, unknown>): PublicFastingItem {
  return {
    id: text(row.id, ''),
    day: numberValue(row.ramadhan_day ?? row.day, 0),
    ramadhan_day: numberValue(row.ramadhan_day ?? row.day, 0),
    hijriDate: text(row.hijri_date ?? row.hijriDate, ''),
    hijri_date: text(row.hijri_date ?? row.hijriDate, ''),
    gregorianDate: text(row.gregorian_date ?? row.gregorianDate, ''),
    gregorian_date: text(row.gregorian_date ?? row.gregorianDate, ''),
    imsak: text(row.imsak, ''),
    subuh: text(row.subuh, ''),
    dzuhur: text(row.dzuhur, ''),
    ashar: text(row.ashar, ''),
    maghrib: text(row.maghrib, ''),
    isya: text(row.isya, ''),
  }
}

function fallbackEventsNormalized(): PublicEvent[] {
  return fallbackEvents.map((item) => normalizeEvent(item as unknown as Record<string, unknown>))
}

function fallbackAnnouncementsNormalized(): PublicAnnouncement[] {
  return fallbackAnnouncements.map((item) => normalizeAnnouncement(item as unknown as Record<string, unknown>))
}

function fallbackArticlesNormalized(): PublicArticle[] {
  return fallbackArticles.map((item) => normalizeArticle(item as unknown as Record<string, unknown>))
}

function fallbackFinanceNormalized(): PublicFinanceReport[] {
  return fallbackFinanceReports.map((item) => normalizeFinance(item as unknown as Record<string, unknown>))
}

export async function getMosqueProfile(): Promise<PublicMosque> {
  if (!canUseSupabaseAdmin()) return fallbackMosque

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_profile')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error || !data) return fallbackMosque
  return normalizeMosque(data as Record<string, unknown>)
}

function getPrayerDefaults() {
  return {
    province: process.env.PRAYER_DEFAULT_PROVINCE || 'Jawa Timur',
    city: process.env.PRAYER_DEFAULT_CITY || 'Kab. Blitar',
    latitude: process.env.PRAYER_DEFAULT_LATITUDE || '-8.2327',
    longitude: process.env.PRAYER_DEFAULT_LONGITUDE || '112.1621',
  }
}

function mapPrayerManual(manual: Record<string, unknown>) {
  const items = [
    { name: 'Imsak', key: 'imsak' },
    { name: 'Subuh', key: 'subuh' },
    { name: 'Dzuhur', key: 'dzuhur' },
    { name: 'Ashar', key: 'ashar' },
    { name: 'Maghrib', key: 'maghrib' },
    { name: 'Isya', key: 'isya' },
  ]

  return items.map((item) => ({ name: item.name, time: text(manual[item.key], '') })).filter((item) => item.time)
}

async function getSupabasePrayerTimes() {
  if (!canUseSupabaseAdmin()) return null

  const defaults = getPrayerDefaults()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('prayer_settings')
    .select('*')
    .eq('city', defaults.city)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error || !data) return null
  const manual = (data as { manual_times?: Record<string, unknown> }).manual_times || {}
  const times = mapPrayerManual(manual)
  return times.length ? times : null
}

async function getAladhanPrayerTimes() {
  const defaults = getPrayerDefaults()

  try {
    const url = new URL('https://api.aladhan.com/v1/timings')
    url.searchParams.set('latitude', defaults.latitude)
    url.searchParams.set('longitude', defaults.longitude)
    url.searchParams.set('method', '20')

    const response = await fetch(url, { next: { revalidate: 3600 } })
    if (!response.ok) return null

    const result = (await response.json()) as { data?: { timings?: Record<string, string> } }
    const timings = result.data?.timings
    if (!timings) return null

    return [
      { name: 'Imsak', time: timings.Imsak },
      { name: 'Subuh', time: timings.Fajr },
      { name: 'Dzuhur', time: timings.Dhuhr },
      { name: 'Ashar', time: timings.Asr },
      { name: 'Maghrib', time: timings.Maghrib },
      { name: 'Isya', time: timings.Isha },
    ].filter((item) => Boolean(item.time))
  } catch {
    return null
  }
}

export async function getPrayerTimes(): Promise<{ name: string; time: string }[]> {
  const provider = process.env.PRAYER_API_PROVIDER || 'aladhan'

  if (provider === 'aladhan') {
    const aladhan = await getAladhanPrayerTimes()
    if (aladhan?.length) return aladhan

    const manual = await getSupabasePrayerTimes()
    if (manual?.length) return manual

    return fallbackPrayerTimes
  }

  if (provider === 'supabase' || provider === 'manual') {
    const manual = await getSupabasePrayerTimes()
    if (manual?.length) return manual

    const aladhan = await getAladhanPrayerTimes()
    if (aladhan?.length) return aladhan

    return fallbackPrayerTimes
  }

  return fallbackPrayerTimes
}

export async function getEvents(): Promise<PublicEvent[]> {
  if (!canUseSupabaseAdmin()) return fallbackEventsNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackEventsNormalized()
  return (data as Record<string, unknown>[]).map(normalizeEvent)
}

export async function getEventBySlug(slug: string): Promise<PublicEvent | null> {
  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase.from('events').select('*').eq('slug', slug).maybeSingle()
    if (!error && data) return normalizeEvent(data as Record<string, unknown>)
  }

  return fallbackEventsNormalized().find((item) => item.slug === slug) || null
}

export async function getAnnouncements(): Promise<PublicAnnouncement[]> {
  if (!canUseSupabaseAdmin()) return fallbackAnnouncementsNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackAnnouncementsNormalized()
  return (data as Record<string, unknown>[]).map(normalizeAnnouncement)
}

export async function getArticles(): Promise<PublicArticle[]> {
  if (!canUseSupabaseAdmin()) return fallbackArticlesNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackArticlesNormalized()
  return (data as Record<string, unknown>[]).map(normalizeArticle)
}

export async function getArticleBySlug(slug: string): Promise<PublicArticle | null> {
  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase.from('articles').select('*').eq('slug', slug).maybeSingle()
    if (!error && data) return normalizeArticle(data as Record<string, unknown>)
  }

  return fallbackArticlesNormalized().find((item) => item.slug === slug) || null
}

export async function getDonationAccounts(): Promise<PublicDonationAccount[]> {
  if (!canUseSupabaseAdmin()) return [fallbackDonationAccount()]

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('donation_accounts')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (error || !data?.length) return [fallbackDonationAccount()]
  return (data as Record<string, unknown>[]).map(normalizeDonationAccount)
}

export async function getFinanceReports(): Promise<PublicFinanceReport[]> {
  if (!canUseSupabaseAdmin()) return fallbackFinanceNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('finance_reports')
    .select('*')
    .order('transaction_date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackFinanceNormalized()
  return (data as Record<string, unknown>[]).map(normalizeFinance)
}

export async function getGalleryImages(): Promise<PublicGalleryImage[]> {
  if (!canUseSupabaseAdmin()) return fallbackGallery.map((title, index) => ({ title, position: index }))

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('gallery_images')
    .select('*')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackGallery.map((title, index) => ({ title, position: index }))
  return (data as Record<string, unknown>[]).map(normalizeGallery)
}


export async function getMosqueOfficials(): Promise<PublicOfficial[]> {
  if (!canUseSupabaseAdmin()) return fallbackOfficialsNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_officials')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error || !data?.length) return fallbackOfficialsNormalized()
  return (data as Record<string, unknown>[]).map(normalizeOfficial)
}


export async function getBanners(): Promise<PublicBanner[]> {
  if (!canUseSupabaseAdmin()) return fallbackBannersNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('banners')
    .select('*')
    .eq('is_active', true)
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackBannersNormalized()
  return (data as Record<string, unknown>[]).map(normalizeBanner)
}

export async function getPrograms(): Promise<PublicProgram[]> {
  if (!canUseSupabaseAdmin()) return fallbackProgramsNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('mosque_programs')
    .select('*')
    .eq('status', 'active')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackProgramsNormalized()
  return (data as Record<string, unknown>[]).map(normalizeProgram)
}

export async function getDutySchedules(): Promise<PublicDutySchedule[]> {
  if (!canUseSupabaseAdmin()) return fallbackDutySchedulesNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('duty_schedules')
    .select('*')
    .eq('status', 'active')
    .order('schedule_date', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackDutySchedulesNormalized()
  return (data as Record<string, unknown>[]).map(normalizeDutySchedule)
}


export async function getIslamicBooks(): Promise<PublicIslamicBook[]> {
  if (!canUseSupabaseAdmin()) return fallbackIslamicBooksNormalized()

  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('islamic_books')
    .select('*')
    .eq('status', 'published')
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (error || !data?.length) return fallbackIslamicBooksNormalized()
  return (data as Record<string, unknown>[]).map(normalizeIslamicBook)
}

export async function getIslamicBookBySlug(slug: string): Promise<PublicIslamicBook | null> {
  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase
      .from('islamic_books')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (!error && data) return normalizeIslamicBook(data as Record<string, unknown>)
  }

  return fallbackIslamicBooksNormalized().find((item) => item.slug === slug) || null
}


export async function getIslamicBookSections(slug: string): Promise<PublicIslamicBookSection[]> {
  if (canUseSupabaseAdmin()) {
    const supabase = createSupabaseAdmin()
    const { data, error } = await supabase
      .from('islamic_book_sections')
      .select('*')
      .eq('book_slug', slug)
      .eq('status', 'published')
      .order('position', { ascending: true })
      .order('created_at', { ascending: true })

    if (!error && data?.length) {
      return (data as Record<string, unknown>[]).map(normalizeIslamicBookSection)
    }
  }

  return fallbackIslamicBookSectionsNormalized(slug)
}


function getFastingDefaults() {
  return {
    province: process.env.FASTING_DEFAULT_PROVINCE || 'Jawa Timur',
    city: process.env.FASTING_DEFAULT_CITY || 'Kab. Blitar',
  }
}

type EquranFastingItem = {
  tanggal?: number | string
  imsak?: string
  subuh?: string
  dzuhur?: string
  ashar?: string
  maghrib?: string
  isya?: string
}

type EquranFastingResponse = {
  code?: number
  message?: string
  data?: {
    provinsi?: string
    kabkota?: string
    hijriah?: string
    masehi?: string
    imsakiyah?: EquranFastingItem[]
  }
}

function fallbackFastingData(source = 'fallback-local'): PublicFastingData {
  const defaults = getFastingDefaults()

  return {
    meta: {
      ...fastingMeta,
      provider: 'Imsakiyah Kab. Blitar',
      province: defaults.province,
      city: defaults.city,
      note: 'Jadwal imsakiyah wilayah Kab. Blitar, Jawa Timur.',
    },
    data: ramadhanSchedule,
    sunnah: sunnahFasts,
    source,
  }
}


function timeoutSignal(ms = 8000) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), ms)
  return { signal: controller.signal, done: () => clearTimeout(timeout) }
}

async function getEquranPublicFasting(): Promise<PublicFastingData | null> {
  const defaults = getFastingDefaults()

  try {
    const timeout = timeoutSignal(8000)
    const response = await fetch('https://equran.id/api/v2/imsakiyah', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        provinsi: defaults.province,
        kabkota: defaults.city,
      }),
      next: {
        revalidate: 86400,
      },
      signal: timeout.signal,
    })
    timeout.done()

    if (!response.ok) return null

    const result = (await response.json()) as EquranFastingResponse
    const imsakiyah = result.data?.imsakiyah

    if (!Array.isArray(imsakiyah) || imsakiyah.length === 0) return null

    return {
      meta: {
        ...fastingMeta,
        provider: 'Imsakiyah Kab. Blitar',
        province: result.data?.provinsi || defaults.province,
        city: result.data?.kabkota || defaults.city,
        hijriYear: result.data?.hijriah ? `${result.data.hijriah} H` : fastingMeta.hijriYear,
        gregorianYear: result.data?.masehi ? `${result.data.masehi} M` : fastingMeta.gregorianYear,
        note: 'Jadwal imsakiyah wilayah Kab. Blitar, Jawa Timur.',
      },
      data: imsakiyah.map((item, index) => {
        const day = Number(item.tanggal || index + 1)

        return {
          id: `equran-${day}`,
          day,
          ramadhan_day: day,
          hijriDate: `${day} Ramadhan ${result.data?.hijriah || '1447'} H`,
          hijri_date: `${day} Ramadhan ${result.data?.hijriah || '1447'} H`,
          gregorianDate: '-',
          gregorian_date: '-',
          imsak: text(item.imsak, '-'),
          subuh: text(item.subuh, '-'),
          dzuhur: text(item.dzuhur, '-'),
          ashar: text(item.ashar, '-'),
          maghrib: text(item.maghrib, '-'),
          isya: text(item.isya, '-'),
        }
      }),
      sunnah: sunnahFasts,
      source: 'equran',
    }
  } catch {
    return null
  }
}

async function getSupabasePublicFasting(): Promise<PublicFastingData | null> {
  if (!canUseSupabaseAdmin()) return null

  const defaults = getFastingDefaults()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('fasting_schedules')
    .select('*')
    .eq('type', 'ramadhan')
    .eq('province', defaults.province)
    .eq('city', defaults.city)
    .order('ramadhan_day', { ascending: true })

  if (error || !data?.length) return null

  const first = data[0] as Record<string, unknown>
  return {
    meta: {
      ...fastingMeta,
      provider: 'Imsakiyah Kab. Blitar',
      province: text(first.province, defaults.province),
      city: text(first.city, defaults.city),
      hijriYear: text(first.hijri_year, fastingMeta.hijriYear),
      gregorianYear: text(first.gregorian_year, fastingMeta.gregorianYear),
      note: 'Jadwal imsakiyah wilayah Kab. Blitar, Jawa Timur.',
    },
    data: (data as Record<string, unknown>[]).map(normalizeFasting),
    sunnah: sunnahFasts,
    source: 'supabase',
  }
}

export async function getFastingSchedule(): Promise<PublicFastingData> {
  const provider = process.env.FASTING_API_PROVIDER || 'equran'

  if (provider === 'equran') {
    const equranData = await getEquranPublicFasting()
    if (equranData) return equranData

    const supabaseData = await getSupabasePublicFasting()
    if (supabaseData) {
      return {
        ...supabaseData,
        meta: {
          ...supabaseData.meta,
          note: 'Jadwal imsakiyah wilayah Kab. Blitar, Jawa Timur.',
        },
      }
    }

    return fallbackFastingData('equran-error')
  }

  if (provider === 'supabase') {
    const supabaseData = await getSupabasePublicFasting()
    if (supabaseData) return supabaseData

    const equranData = await getEquranPublicFasting()
    if (equranData) {
      return {
        ...equranData,
        meta: {
          ...equranData.meta,
          note: 'Jadwal imsakiyah wilayah Kab. Blitar, Jawa Timur.',
        },
      }
    }

    return fallbackFastingData('supabase-empty')
  }

  return fallbackFastingData()
}

export function financeSummary(items: PublicFinanceReport[]) {
  const income = items.filter((item) => item.type === 'Pemasukan').reduce((sum, item) => sum + Number(item.amount || 0), 0)
  const expense = items.filter((item) => item.type === 'Pengeluaran').reduce((sum, item) => sum + Number(item.amount || 0), 0)
  return { income, expense, balance: income - expense }
}
