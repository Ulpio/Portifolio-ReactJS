import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { SITE_URL, BASE_PATH } from './src/data/site.js'

// Exposed to index.html as %VITE_SITE_URL% (canonical, og and JSON-LD URLs).
process.env.VITE_SITE_URL = SITE_URL

// https://vite.dev/config/
export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
})
