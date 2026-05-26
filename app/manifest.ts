import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Masjid Nurussuhudin',
    short_name: 'Nurussuhudin',
    description: 'Website resmi Masjid Nurussuhudin Gunung Gede Sumber Bendo, Kab. Blitar, Jawa Timur.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ecfdf5',
    theme_color: '#065f46',
    lang: 'id',
    orientation: 'portrait-primary',
    categories: ['religion', 'community', 'education'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  }
}
