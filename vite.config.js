import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Calculadora de Tanques Industriales',
        short_name: 'Tanques',
        description: 'Calculadora industrial de tanques horizontales y ovalados',
        theme_color: '#0b132b',
        background_color: '#0b132b',
        display: 'standalone',
        start_url: '.',
        icons: [
  {
    src: 'icon-192.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'any maskable'
  },
  {
    src: 'icon-512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'any maskable'
  }
]
      }
    })
  ]
})