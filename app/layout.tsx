import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/navbar'
import { BottomNav } from '@/components/layout/bottom-nav'
import { Footer } from '@/components/layout/footer'
import { mosque } from '@/data/site'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://masjid-digital-six.vercel.app').replace(/\/$/, '')
const title = `${mosque.name} | Website Resmi Masjid Kab. Blitar`
const description = `${mosque.tagline} Informasi jadwal sholat, jadwal puasa, kajian, donasi, laporan keuangan, dan kegiatan masjid di Kab. Blitar, Jawa Timur.`

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#065f46',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: mosque.name,
  title: {
    default: title,
    template: `%s | ${mosque.name}`,
  },
  description,
  keywords: [
    'Masjid Nurussuhudin',
    'Masjid Kab. Blitar',
    'Gunung Gede Sumber Bendo',
    'Jadwal sholat Blitar',
    'Jadwal puasa Blitar',
    'Kajian masjid',
    'Donasi masjid',
  ],
  authors: [{ name: 'DKM Masjid Nurussuhudin' }],
  creator: 'DKM Masjid Nurussuhudin',
  publisher: 'DKM Masjid Nurussuhudin',
  referrer: 'origin-when-cross-origin',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: mosque.name,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/og-masjid.svg',
        width: 1200,
        height: 630,
        alt: `${mosque.name} Kab. Blitar`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-masjid.svg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}
