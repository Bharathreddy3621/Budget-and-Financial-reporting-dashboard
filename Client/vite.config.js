import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:8000',
      '/budgets': 'http://localhost:8000',
      '/categories': 'http://localhost:8000',
      '/transactions': 'http://localhost:8000',
      '/reports': 'http://localhost:8000',
    },
  },
})
