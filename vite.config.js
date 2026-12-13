import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps the build portable (any local static server or sub-folder).
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: { port: 5173, host: true },
  build: { chunkSizeWarningLimit: 900 },
});
