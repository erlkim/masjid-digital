import type { MetadataRoute } from 'next'
import { articles, events } from '@/data/site'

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
  ]
}
