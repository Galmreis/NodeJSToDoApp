import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // During development the React app runs on port 5173 and the Node server on
  // 3000. This "proxy" forwards any request starting with /api to the server,
  // so the browser thinks everything comes from one place (no CORS headaches).
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
