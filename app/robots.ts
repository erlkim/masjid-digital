import type { MetadataRoute } from 'next'

function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://masjid-digital-six.vercel.app').replace(/\/$/, '')
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteUrl()
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/admin', '/api/uploads'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
