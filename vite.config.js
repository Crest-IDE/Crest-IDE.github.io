import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages base URL compatibility
  base: '/',
  build: {
    rollupOptions: {
      input: { main: 'index.html', download: 'download/index.html' }
    }
  },
  server: {
    host: true,
    port: 5173
  }
});
