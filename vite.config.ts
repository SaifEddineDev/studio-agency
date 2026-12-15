import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  // The production build is hosted at github.com/<owner>/studio-agency.
  base: command === 'build' ? '/studio-agency/' : '/',
  plugins: [react()],
}))
