import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The library build: one ES module plus one stylesheet. React stays external so apps control its version.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/lib.ts', formats: ['es'], fileName: 'index', cssFileName: 'koi-ui' },
    // react-markdown and remark-gfm are dependencies: the app installs them, so its bundler keeps one copy.
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime', 'react-markdown', 'remark-gfm'] },
  },
})
