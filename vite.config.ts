import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const preview = mode === 'preview'
  const name = preview ? 'Flip It! Preview' : 'Flip It!'

  return {
    base: preview ? '/flip-it-preview/' : '/flip-it/',
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          name,
          short_name: name,
          description: 'The party guessing game',
          theme_color: '#0f172a',
          background_color: '#0f172a',
          display: 'standalone',
          orientation: 'portrait',
          icons: [
            {
              src: 'favicon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any maskable',
            },
          ],
        },
        workbox: {
          cacheId: preview ? 'flip-it-preview' : undefined,
          globPatterns: ['**/*.{js,css,html,svg}'],
        },
      }),
    ],
  }
})
