import type { VitePWAOptions } from 'vite-plugin-pwa'

// App files are cached on the phone; the timetable itself is stored by src/hooks/useTimetable.ts.
export const pwaOptions: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  includeAssets: ['apple-touch-icon.png'],
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,webp,png,woff2}'],
    // When /status.json is opened in a browser, serve the file itself, not the app.
    navigateFallbackDenylist: [/\.json$/],
  },
  manifest: {
    id: '/',
    name: 'Adalar vapur saatleri',
    short_name: 'Vapur',
    description: 'Adalar vapur saatleri, internetsiz de çalışır.',
    lang: 'tr',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#bfe6ee',
    theme_color: '#bfe6ee',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  },
}
