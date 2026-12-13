import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE sets the public path, e.g. /verdant-estates/ for GitHub Pages (npm run build:pages).
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  server: { port: 5173, host: true },
  build: { chunkSizeWarningLimit: 900 },
});
