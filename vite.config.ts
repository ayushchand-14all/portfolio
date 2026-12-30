import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Use '/' for Vercel root deployments; switch to '/<repo-name>/' only for GitHub Pages project sites.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
