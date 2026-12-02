import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    // Public tunnels (Cloudflare / LocalTunnel / Serveo) proxy with their own Host header.
    allowedHosts: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    allowedHosts: true,
  },
})

