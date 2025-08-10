import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LinkNest - Advanced Link Analysis & SEO Tools',
    short_name: 'LinkNest',
    description: 'Powerful link analysis and SEO optimization tools to boost your website\'s performance and search rankings.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#667eea',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    categories: ['business', 'productivity', 'utilities'],
    lang: 'en',
    orientation: 'portrait-primary',
  }
}
