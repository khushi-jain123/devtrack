import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Configured for GitHub Pages deployment under https://<username>.github.io/devtrack/
  base: process.env.NODE_ENV === 'production' ? '/devtrack/' : '/',
})
