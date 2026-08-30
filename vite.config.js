import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // Force IPv4 loopback — sandboxed shells sometimes have Vite bind IPv6-only
    // ([::1]) while the sorb-juice bridge binds 127.0.0.1, so the two can't
    // reach each other over "localhost" resolution. Explicit host avoids it.
    host: '127.0.0.1',
  },
})
