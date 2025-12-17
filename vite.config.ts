import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],

  server: {
    host: true,        // КЛЮЧЕВО: слушать 0.0.0.0
    port: 5173,
    strictPort: true,

    // можно оставить, не мешает
    allowedHosts: [
      '.trycloudflare.com',
      '.ngrok.io',
      '.loca.lt',
    ],
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

