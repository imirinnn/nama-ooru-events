import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' makes the build work from any sub-path, e.g. GitHub Pages at /nama-ooru-events/
export default defineConfig({
  base: './',
  plugins: [react()],
})
