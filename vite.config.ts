import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    allowedHosts: ['localhost', '127.0.0.1', '*.vercel.run', '*.vercel.app'],
    middlewareMode: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
