import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  base: '/livestock/',
  plugins: [react(), tailwindcss()],
  // base: '/unfpa-population/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    include: ['topojson-client'],
  },

  server: {
    port: 5173,
    proxy: {
      '/api-proxy': {
        target: 'https://dicra.nabard.org',
        changeOrigin: true,
        secure: true, // set to false if the target uses a self-signed cert
        rewrite: (path) => path.replace(/^\/api-proxy/, ''),
      },
    },
  },
});
