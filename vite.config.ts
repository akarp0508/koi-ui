import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// The gallery page is the only thing Vite serves for now; the library build comes later.
export default defineConfig({
  root: 'gallery',
  plugins: [react()],
  test: { root: '.', environment: 'jsdom' },
})
