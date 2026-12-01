import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          recharts: ['recharts'],
          leaflet: ['leaflet'],
          markdown: ['react-markdown', 'remark-gfm'],
          zip: ['@zip.js/zip.js'],
        }
      }
    }
  },
  server: {
    host: true, // Permite acceder desde el móvil en la misma red Wi-Fi (0.0.0.0)
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
});
