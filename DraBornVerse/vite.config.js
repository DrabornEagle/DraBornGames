import { defineConfig } from 'vite'
export default defineConfig({
  base: '/DraBornVerse/',
  build: { target: 'es2022', chunkSizeWarningLimit: 800 },
})
