import type { MetadataRoute } from 'next'
import { articles, events, islamicBooks } from '@/data/site'

function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://masjid-digital-six.vercel.app').replace(/\/$/, '')
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl()
  const now = new Date()
  const staticRoutes = [
    '',
    '/profil',
    '/jadwal-sholat',
    '/jadwal-puasa',
    '/kajian',
    '/kitab',
    '/kitab/quran',
    '/doa',
    '/cari',
    '/pengumuman',
    '/donasi',
    '/laporan-keuangan',
    '/galeri',
    '/artikel',
    '/kontak',
  ]

  return [
    ...staticRoutes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: now })),
    ...events.map((event) => ({ url: `${baseUrl}/kajian/${event.slug}`, lastModified: now })),
    ...articles.map((article) => ({ url: `${baseUrl}/artikel/${article.slug}`, lastModified: now })),
    ...islamicBooks.map((book) => ({ url: `${baseUrl}/kitab/${book.slug}`, lastModified: now })),
    ...Array.from({ length: 114 }, (_, index) => ({ url: `${baseUrl}/kitab/quran/${index + 1}`, lastModified: now })),
  ]
}
