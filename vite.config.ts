import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'client-entry.tsx',
      external: ['react', 'react-dom'],
      output: {
        entryFileNames: 'client-entry.js',
        assetFileNames: 'client-entry[extname]',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    }
  }
})
