import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: "/lumiere-skincare/", // 👈 IMPORTANT for GitHub Pages

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'GlowCare Skincare',
        short_name: 'GlowCare',
        start_url: '/lumiere-skincare/', // 👈 FIXED for deployment
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#f8e8ee',
        icons: [
          {
            src: '/logo192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/logo512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})