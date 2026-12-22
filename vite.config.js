import seo from './seo-plugin.js';
import { loadEnv } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, /api requests are forwarded to the backend, so no CORS setup is needed locally.
export default defineConfig(({ mode }) => ({
  plugins: [react(), seo(loadEnv(mode, process.cwd()).VITE_SITE_URL || 'https://example.com')],
  server: {
    port: 5173,
    proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } },
  },
}));
