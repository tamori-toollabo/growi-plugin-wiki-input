import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'client-entry.tsx',
      output: {
        format: 'iife',
        name: 'WikiInputPlugin',
        entryFileNames: 'client-entry.js',
        assetFileNames: 'client-entry[extname]',
      }
    }
  }
})
